import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  Download, 
  Filter, 
  Search,
  Plus,
  Eye,
  Edit,
  Trash2,
  Upload,
  Star,
  MessageSquare
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import { useAuth } from './AuthContext';
import { toast } from "sonner@2.0.3";

interface WeeklyReport {
  id: string;
  week: string;
  projectTitle: string;
  groupName: string;
  submittedBy: string;
  submittedAt: string;
  status: 'draft' | 'submitted' | 'reviewed' | 'approved' | 'overdue';
  completedTasks: string[];
  inProgressTasks: string[];
  upcomingTasks: string[];
  blockers: string[];
  achievements: string[];
  hoursWorked: number;
  progressPercentage: number;
  overallFeedback: string;
  supervisorFeedback?: string;
  rating?: number;
  attachments: string[];
  nextWeekFocus: string[];
}

const mockWeeklyReports: WeeklyReport[] = [
  {
    id: '1',
    week: 'Tuần 5 - 2024 (22/01 - 28/01)',
    projectTitle: 'Hệ thống AI Chatbot cho Giáo dục',
    groupName: 'AI Research Team',
    submittedBy: 'Nguyễn Văn An',
    submittedAt: '2024-01-28 23:45',
    status: 'approved',
    completedTasks: [
      'Hoàn thành training model NLP cho tiếng Việt',
      'Implement basic chat interface',
      'Setup CI/CD pipeline',
      'Viết unit tests cho core modules'
    ],
    inProgressTasks: [
      'Optimize model performance',
      'Integrate với database',
      'Testing với real data'
    ],
    upcomingTasks: [
      'Deploy lên staging environment',
      'User acceptance testing',
      'Performance optimization',
      'Documentation completion'
    ],
    blockers: [
      'Thiếu access vào production database',
      'Chờ review code từ mentor'
    ],
    achievements: [
      'Model accuracy đạt 85%',
      'Response time dưới 2 giây',
      'Zero critical bugs trong testing'
    ],
    hoursWorked: 42,
    progressPercentage: 75,
    overallFeedback: 'Tu��n này team đã đạt được nhiều milestone quan trọng. Model AI đã được training thành công và cho kết quả khả quan. Tuy nhiên vẫn còn một số thách thức về performance cần được giải quyết.',
    supervisorFeedback: 'Excellent progress! Tuy nhiên cần cải thiện documentation và code comments.',
    rating: 4,
    attachments: ['week5_demo.mp4', 'model_metrics.pdf', 'code_review.md'],
    nextWeekFocus: [
      'Performance optimization',
      'Production deployment',
      'User feedback collection'
    ]
  },
  {
    id: '2',
    week: 'Tuần 4 - 2024 (15/01 - 21/01)',
    projectTitle: 'Blockchain-based Supply Chain Management',
    groupName: 'Blockchain Developers',
    submittedBy: 'Trần Thị Bình',
    submittedAt: '2024-01-21 18:30',
    status: 'reviewed',
    completedTasks: [
      'Deploy smart contracts lên Ethereum testnet',
      'Implement basic CRUD operations',
      'Setup Metamask integration'
    ],
    inProgressTasks: [
      'Frontend integration với Web3',
      'Gas optimization',
      'Security audit preparation'
    ],
    upcomingTasks: [
      'Mainnet deployment',
      'Load testing',
      'User manual creation'
    ],
    blockers: [
      'High gas fees trên testnet',
      'Complex contract interactions'
    ],
    achievements: [
      'Smart contracts fully functional',
      'Zero security vulnerabilities found'
    ],
    hoursWorked: 38,
    progressPercentage: 60,
    overallFeedback: 'Smart contracts đã được deploy thành công. Tuy nhiên cần tối ưu gas fees và cải thiện user experience.',
    attachments: ['contracts_audit.pdf', 'gas_analysis.xlsx'],
    nextWeekFocus: [
      'Gas optimization',
      'Frontend polishing',
      'Security review'
    ]
  },
  {
    id: '3',
    week: 'Tuần 3 - 2024 (08/01 - 14/01)',
    projectTitle: 'IoT Smart Home Automation System',
    groupName: 'IoT Innovation Lab',
    submittedBy: 'Lê Minh Châu',
    submittedAt: '2024-01-15 08:15',
    status: 'overdue',
    completedTasks: [
      'Setup basic sensor network',
      'Implement data collection'
    ],
    inProgressTasks: [
      'Mobile app development',
      'Cloud integration',
      'Real-time dashboard'
    ],
    upcomingTasks: [
      'Testing with multiple devices',
      'Power optimization',
      'Security implementation'
    ],
    blockers: [
      'Sensor hardware delays',
      'WiFi connectivity issues',
      'Power consumption too high'
    ],
    achievements: [
      'Successful data transmission',
      'Basic automation working'
    ],
    hoursWorked: 35,
    progressPercentage: 40,
    overallFeedback: 'Tiến độ chậm hơn dự kiến do các vấn đề về hardware. Cần hỗ trợ từ mentor về troubleshooting.',
    attachments: ['sensor_data.csv', 'hardware_issues.pdf'],
    nextWeekFocus: [
      'Hardware troubleshooting',
      'Alternative solutions research',
      'Timeline adjustment'
    ]
  }
];

const statusConfig = {
  draft: { label: 'Bản nháp', color: 'bg-gray-100 text-gray-800' },
  submitted: { label: 'Đã nộp', color: 'bg-blue-100 text-blue-800' },
  reviewed: { label: 'Đã xem xét', color: 'bg-purple-100 text-purple-800' },
  approved: { label: 'Đã duyệt', color: 'bg-green-100 text-green-800' },
  overdue: { label: 'Quá hạn', color: 'bg-red-100 text-red-800' }
};

interface WeeklyReportsProps {
  userRole: 'teacher' | 'admin';
}

export function WeeklyReports({ userRole }: WeeklyReportsProps) {
  const [reports, setReports] = useState<WeeklyReport[]>(mockWeeklyReports);
  const [selectedReport, setSelectedReport] = useState<WeeklyReport | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [timeFilter, setTimeFilter] = useState<string>('current-month');
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const { user } = useAuth();

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.projectTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.groupName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.submittedBy.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || report.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleViewReport = (report: WeeklyReport) => {
    setSelectedReport(report);
  };

  const handleApproveReport = (reportId: string) => {
    setReports(prev => prev.map(report => 
      report.id === reportId 
        ? { ...report, status: 'approved' as const, rating: 4 }
        : report
    ));
    toast.success('Đã duyệt báo cáo tuần');
  };

  const handleRequestRevision = (reportId: string) => {
    setReports(prev => prev.map(report => 
      report.id === reportId 
        ? { ...report, status: 'submitted' as const }
        : report
    ));
    toast.success('Đã yêu cầu chỉnh sửa báo cáo');
  };

  const handleExportReports = () => {
    toast.success('Xuất báo cáo tuần thành công');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="size-4 text-green-500" />;
      case 'reviewed':
        return <Eye className="size-4 text-purple-500" />;
      case 'submitted':
        return <FileText className="size-4 text-blue-500" />;
      case 'overdue':
        return <AlertTriangle className="size-4 text-red-500" />;
      default:
        return <Clock className="size-4 text-gray-500" />;
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 60) return 'bg-blue-500';
    if (progress >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Báo cáo tuần</h1>
          <p className="text-muted-foreground mt-1">
            Theo dõi và đánh giá báo cáo tuần của các nhóm
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExportReports}>
            <Download className="size-4 mr-2" />
            Xuất báo cáo
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <FileText className="size-5 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Tổng báo cáo</p>
                <p className="text-2xl font-bold">{reports.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="size-5 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Đã duyệt</p>
                <p className="text-2xl font-bold">
                  {reports.filter(r => r.status === 'approved').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="size-5 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Chờ xem xét</p>
                <p className="text-2xl font-bold">
                  {reports.filter(r => r.status === 'submitted').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="size-5 text-red-500" />
              <div>
                <p className="text-sm text-muted-foreground">Quá hạn</p>
                <p className="text-2xl font-bold">
                  {reports.filter(r => r.status === 'overdue').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  placeholder="Tìm kiếm dự án, nhóm, người nộp..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Trạng thái" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả trạng thái</SelectItem>
                <SelectItem value="submitted">Đã nộp</SelectItem>
                <SelectItem value="reviewed">Đã xem xét</SelectItem>
                <SelectItem value="approved">Đã duyệt</SelectItem>
                <SelectItem value="overdue">Quá hạn</SelectItem>
              </SelectContent>
            </Select>
            <Select value={timeFilter} onValueChange={setTimeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Thời gian" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="current-week">Tuần này</SelectItem>
                <SelectItem value="current-month">Tháng này</SelectItem>
                <SelectItem value="last-month">Tháng trước</SelectItem>
                <SelectItem value="all-time">Tất cả</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Reports List */}
      <div className="space-y-4">
        {filteredReports.map((report, index) => (
          <motion.div
            key={report.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="hover:shadow-md transition-all duration-200">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1 space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-semibold mb-1">{report.projectTitle}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {report.groupName} • Nộp bởi: {report.submittedBy}
                        </p>
                        <div className="flex items-center gap-2 mb-3">
                          <Badge className={statusConfig[report.status].color}>
                            {getStatusIcon(report.status)}
                            <span className="ml-1">{statusConfig[report.status].label}</span>
                          </Badge>
                          <Badge variant="outline">{report.week}</Badge>
                          {report.rating && (
                            <Badge variant="secondary">
                              <Star className="size-3 mr-1" />
                              {report.rating}/5
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Progress and Hours */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-sm font-medium mb-1">Tiến độ dự án</p>
                        <div className="flex items-center space-x-2">
                          <Progress value={report.progressPercentage} className="flex-1 h-2" />
                          <span className="text-sm font-medium">{report.progressPercentage}%</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium mb-1">Giờ làm việc</p>
                        <p className="text-sm">
                          <span className="font-medium text-blue-600">{report.hoursWorked} giờ</span>
                          <span className="text-muted-foreground"> / tuần</span>
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-medium mb-1">Nộp lúc</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(report.submittedAt).toLocaleString('vi-VN')}
                        </p>
                      </div>
                    </div>

                    {/* Quick Summary */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="font-medium text-green-600 mb-1">
                          Hoàn thành ({report.completedTasks.length})
                        </p>
                        <ul className="text-muted-foreground space-y-1">
                          {report.completedTasks.slice(0, 2).map((task, i) => (
                            <li key={i} className="line-clamp-1">• {task}</li>
                          ))}
                          {report.completedTasks.length > 2 && (
                            <li className="text-xs">+{report.completedTasks.length - 2} task khác</li>
                          )}
                        </ul>
                      </div>
                      <div>
                        <p className="font-medium text-blue-600 mb-1">
                          Đang làm ({report.inProgressTasks.length})
                        </p>
                        <ul className="text-muted-foreground space-y-1">
                          {report.inProgressTasks.slice(0, 2).map((task, i) => (
                            <li key={i} className="line-clamp-1">• {task}</li>
                          ))}
                          {report.inProgressTasks.length > 2 && (
                            <li className="text-xs">+{report.inProgressTasks.length - 2} task khác</li>
                          )}
                        </ul>
                      </div>
                      <div>
                        <p className="font-medium text-red-600 mb-1">
                          Vướng mắc ({report.blockers.length})
                        </p>
                        <ul className="text-muted-foreground space-y-1">
                          {report.blockers.slice(0, 2).map((blocker, i) => (
                            <li key={i} className="line-clamp-1">• {blocker}</li>
                          ))}
                          {report.blockers.length > 2 && (
                            <li className="text-xs">+{report.blockers.length - 2} vấn đề khác</li>
                          )}
                        </ul>
                      </div>
                    </div>

                    {/* Supervisor Feedback */}
                    {report.supervisorFeedback && (
                      <div className="bg-muted/50 rounded-md p-3">
                        <p className="text-sm font-medium mb-1">Phản hồi từ giảng viên:</p>
                        <p className="text-sm text-muted-foreground">{report.supervisorFeedback}</p>
                      </div>
                    )}

                    {/* Attachments */}
                    {report.attachments.length > 0 && (
                      <div className="flex items-center text-xs text-muted-foreground">
                        <FileText className="size-3 mr-1" />
                        <span>{report.attachments.length} file đính kèm: </span>
                        <span className="ml-1">{report.attachments.join(', ')}</span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2 ml-4">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" onClick={() => handleViewReport(report)}>
                          <Eye className="size-4 mr-2" />
                          Xem chi tiết
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="text-xl">
                            Báo cáo tuần - {report.projectTitle}
                          </DialogTitle>
                          <DialogDescription>
                            {report.week} • {report.groupName}
                          </DialogDescription>
                        </DialogHeader>
                        
                        {selectedReport && (
                          <Tabs defaultValue="summary" className="mt-4">
                            <TabsList>
                              <TabsTrigger value="summary">Tóm tắt</TabsTrigger>
                              <TabsTrigger value="details">Chi tiết</TabsTrigger>
                              <TabsTrigger value="feedback">Phản hồi</TabsTrigger>
                            </TabsList>
                            
                            <TabsContent value="summary" className="space-y-4">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Card>
                                  <CardContent className="p-4">
                                    <h4 className="font-medium mb-2">Thống kê tuần</h4>
                                    <div className="space-y-2 text-sm">
                                      <div className="flex justify-between">
                                        <span>Tiến độ dự án:</span>
                                        <span className="font-medium">{selectedReport.progressPercentage}%</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span>Giờ làm việc:</span>
                                        <span className="font-medium">{selectedReport.hoursWorked} giờ</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span>Task hoàn thành:</span>
                                        <span className="font-medium">{selectedReport.completedTasks.length}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span>Vướng mắc:</span>
                                        <span className="font-medium">{selectedReport.blockers.length}</span>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>
                                
                                <Card>
                                  <CardContent className="p-4">
                                    <h4 className="font-medium mb-2">Thành tựu nổi bật</h4>
                                    <ul className="text-sm space-y-1">
                                      {selectedReport.achievements.map((achievement, i) => (
                                        <li key={i} className="flex items-start">
                                          <CheckCircle className="size-3 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                          <span>{achievement}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </CardContent>
                                </Card>
                              </div>
                              
                              <Card>
                                <CardContent className="p-4">
                                  <h4 className="font-medium mb-2">Nhận xét chung</h4>
                                  <p className="text-sm text-muted-foreground">{selectedReport.overallFeedback}</p>
                                </CardContent>
                              </Card>
                            </TabsContent>
                            
                            <TabsContent value="details" className="space-y-4">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <Card>
                                  <CardContent className="p-4">
                                    <h4 className="font-medium mb-2 text-green-600">Công việc đã hoàn thành</h4>
                                    <ul className="text-sm space-y-1">
                                      {selectedReport.completedTasks.map((task, i) => (
                                        <li key={i}>• {task}</li>
                                      ))}
                                    </ul>
                                  </CardContent>
                                </Card>
                                
                                <Card>
                                  <CardContent className="p-4">
                                    <h4 className="font-medium mb-2 text-blue-600">Công việc đang thực hiện</h4>
                                    <ul className="text-sm space-y-1">
                                      {selectedReport.inProgressTasks.map((task, i) => (
                                        <li key={i}>• {task}</li>
                                      ))}
                                    </ul>
                                  </CardContent>
                                </Card>
                                
                                <Card>
                                  <CardContent className="p-4">
                                    <h4 className="font-medium mb-2 text-purple-600">Kế hoạch tuần sau</h4>
                                    <ul className="text-sm space-y-1">
                                      {selectedReport.upcomingTasks.map((task, i) => (
                                        <li key={i}>• {task}</li>
                                      ))}
                                    </ul>
                                  </CardContent>
                                </Card>
                                
                                <Card>
                                  <CardContent className="p-4">
                                    <h4 className="font-medium mb-2 text-red-600">Vướng mắc & Khó khăn</h4>
                                    <ul className="text-sm space-y-1">
                                      {selectedReport.blockers.map((blocker, i) => (
                                        <li key={i}>• {blocker}</li>
                                      ))}
                                    </ul>
                                  </CardContent>
                                </Card>
                              </div>
                            </TabsContent>
                            
                            <TabsContent value="feedback" className="space-y-4">
                              {selectedReport.supervisorFeedback ? (
                                <Card>
                                  <CardContent className="p-4">
                                    <div className="flex items-center justify-between mb-2">
                                      <h4 className="font-medium">Phản hồi từ giảng viên</h4>
                                      {selectedReport.rating && (
                                        <div className="flex items-center">
                                          {[...Array(5)].map((_, i) => (
                                            <Star 
                                              key={i} 
                                              className={`size-4 ${i < selectedReport.rating! ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} 
                                            />
                                          ))}
                                        </div>
                                      )}
                                    </div>
                                    <p className="text-sm text-muted-foreground">{selectedReport.supervisorFeedback}</p>
                                  </CardContent>
                                </Card>
                              ) : (
                                <Card>
                                  <CardContent className="p-4 text-center">
                                    <MessageSquare className="size-8 text-muted-foreground mx-auto mb-2" />
                                    <p className="text-sm text-muted-foreground">Chưa có phản hồi từ giảng viên</p>
                                  </CardContent>
                                </Card>
                              )}
                              
                              {userRole === 'teacher' && (
                                <Card>
                                  <CardContent className="p-4">
                                    <h4 className="font-medium mb-3">Thêm phản hồi</h4>
                                    <div className="space-y-3">
                                      <div>
                                        <Label htmlFor="rating">Đánh giá (1-5 sao)</Label>
                                        <Select>
                                          <SelectTrigger>
                                            <SelectValue placeholder="Chọn đánh giá" />
                                          </SelectTrigger>
                                          <SelectContent>
                                            <SelectItem value="5">⭐⭐⭐⭐⭐ Xuất sắc</SelectItem>
                                            <SelectItem value="4">⭐⭐⭐⭐ Tốt</SelectItem>
                                            <SelectItem value="3">⭐⭐⭐ Trung bình</SelectItem>
                                            <SelectItem value="2">⭐⭐ Yếu</SelectItem>
                                            <SelectItem value="1">⭐ Kém</SelectItem>
                                          </SelectContent>
                                        </Select>
                                      </div>
                                      <div>
                                        <Label htmlFor="feedback">Nhận xét chi tiết</Label>
                                        <Textarea 
                                          placeholder="Nhập phản hồi chi tiết về báo cáo tuần..."
                                          rows={4}
                                        />
                                      </div>
                                      <Button>
                                        <MessageSquare className="size-4 mr-2" />
                                        Gửi phản hồi
                                      </Button>
                                    </div>
                                  </CardContent>
                                </Card>
                              )}
                            </TabsContent>
                          </Tabs>
                        )}
                      </DialogContent>
                    </Dialog>
                    
                    {userRole === 'teacher' && report.status === 'submitted' && (
                      <>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleApproveReport(report.id)}
                        >
                          <CheckCircle className="size-4 mr-2" />
                          Duyệt
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleRequestRevision(report.id)}
                        >
                          <Edit className="size-4 mr-2" />
                          Yêu cầu sửa
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredReports.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="size-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">Không có báo cáo tuần nào</h3>
          <p className="text-muted-foreground">
            {searchQuery ? 'Không tìm thấy báo cáo phù hợp với bộ lọc.' : 'Chưa có báo cáo tuần nào được nộp.'}
          </p>
        </div>
      )}
    </div>
  );
}
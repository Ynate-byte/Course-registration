import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Calendar, 
  Clock, 
  FileText, 
  Download, 
  Search, 
  BarChart3,
  Users,
  CheckCircle,
  AlertTriangle,
  Eye
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { useAuth } from './AuthContext';
import { toast } from "sonner@2.0.3";

interface ProgressReport {
  id: string;
  projectTitle: string;
  groupName: string;
  supervisor: string;
  reportPeriod: string;
  submittedAt: string;
  status: 'submitted' | 'reviewed' | 'approved' | 'needs-revision';
  overallProgress: number;
  tasksCompleted: number;
  totalTasks: number;
  weeklyProgress: number;
  issues: string[];
  achievements: string[];
  nextWeekGoals: string[];
  rating?: number;
  feedback?: string;
  attachments: string[];
}

const mockProgressReports: ProgressReport[] = [
  {
    id: '1',
    projectTitle: 'Hệ thống AI Chatbot cho Giáo dục',
    groupName: 'AI Research Team',
    supervisor: 'TS. Nguyễn Văn A',
    reportPeriod: 'Tuần 5 - 2024',
    submittedAt: '2024-01-28',
    status: 'approved',
    overallProgress: 65,
    tasksCompleted: 13,
    totalTasks: 20,
    weeklyProgress: 15,
    issues: ['Khó khăn trong việc training model với dữ liệu tiếng Việt', 'Thiếu tài liệu về API integration'],
    achievements: ['Hoàn thành module NLP cơ bản', 'Thiết kế giao diện chat interface', 'Setup development environment'],
    nextWeekGoals: ['Optimize model performance', 'Implement real-time chat features', 'Testing với sample data'],
    rating: 4,
    feedback: 'Tiến độ tốt, cần cải thiện documentation',
    attachments: ['progress_week5.pdf', 'demo_video.mp4']
  },
  {
    id: '2',
    projectTitle: 'Blockchain-based Supply Chain Management',
    groupName: 'Blockchain Developers',
    supervisor: 'ThS. Trần Văn Đức',
    reportPeriod: 'Tuần 4 - 2024',
    submittedAt: '2024-01-21',
    status: 'reviewed',
    overallProgress: 40,
    tasksCompleted: 8,
    totalTasks: 20,
    weeklyProgress: 10,
    issues: ['Gas fees cao khi test trên mainnet'],
    achievements: ['Deploy smart contracts lên testnet'],
    nextWeekGoals: ['Security audit cho smart contracts'],
    attachments: ['blockchain_report.pdf']
  },
  {
    id: '3',
    projectTitle: 'IoT Smart Home Automation System',
    groupName: 'IoT Innovation Lab',
    supervisor: 'TS. Phạm Quốc Cường',
    reportPeriod: 'Tuần 3 - 2024',
    submittedAt: '2024-01-14',
    status: 'needs-revision',
    overallProgress: 25,
    tasksCompleted: 5,
    totalTasks: 20,
    weeklyProgress: 8,
    issues: ['Sensor accuracy issues'],
    achievements: ['Sensor data collection working'],
    nextWeekGoals: ['Fix connectivity issues'],
    attachments: ['iot_progress.pdf']
  }
];

const statusConfig = {
  'submitted': { label: 'Đã nộp', color: 'bg-gray-100 text-gray-800' },
  'reviewed': { label: 'Đã xem xét', color: 'bg-blue-100 text-blue-800' },
  'approved': { label: 'Đã duyệt', color: 'bg-green-100 text-green-800' },
  'needs-revision': { label: 'Cần chỉnh sửa', color: 'bg-yellow-100 text-yellow-800' }
};

interface ProgressReportsProps {
  userRole: 'student' | 'teacher' | 'admin' | 'company';
}

export function ProgressReports({ userRole }: ProgressReportsProps) {
  const [reports, setReports] = useState<ProgressReport[]>(mockProgressReports);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedReport, setSelectedReport] = useState<ProgressReport | null>(null);

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.projectTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.groupName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || report.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleViewReport = (report: ProgressReport) => {
    setSelectedReport(report);
  };

  const handleApproveReport = (reportId: string) => {
    setReports(prev => prev.map(report => 
      report.id === reportId 
        ? { ...report, status: 'approved' as const }
        : report
    ));
    toast.success('Đã duyệt báo cáo');
  };

  const handleRequestRevision = (reportId: string) => {
    setReports(prev => prev.map(report => 
      report.id === reportId 
        ? { ...report, status: 'needs-revision' as const }
        : report
    ));
    toast.success('Đã yêu cầu chỉnh sửa báo cáo');
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'text-green-600';
    if (progress >= 60) return 'text-blue-600';
    if (progress >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="size-4 text-green-500" />;
      case 'reviewed':
        return <Eye className="size-4 text-blue-500" />;
      case 'needs-revision':
        return <AlertTriangle className="size-4 text-yellow-500" />;
      default:
        return <Clock className="size-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Báo cáo tiến độ</h1>
          <p className="text-muted-foreground mt-1">
            Theo dõi và quản lý báo cáo tiến độ của các dự án
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => toast.success('Xuất báo cáo thành công')}>
            <Download className="size-4 mr-2" />
            Xuất báo cáo
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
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
              <AlertTriangle className="size-5 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Cần xem xét</p>
                <p className="text-2xl font-bold">
                  {reports.filter(r => r.status === 'submitted' || r.status === 'reviewed').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="size-5 text-purple-500" />
              <div>
                <p className="text-sm text-muted-foreground">Tiến độ TB</p>
                <p className="text-2xl font-bold">
                  {Math.round(reports.reduce((acc, r) => acc + r.overallProgress, 0) / reports.length)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="reports" className="space-y-4">
        <TabsList>
          <TabsTrigger value="reports">Danh sách báo cáo</TabsTrigger>
          <TabsTrigger value="analytics">Phân tích</TabsTrigger>
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
        </TabsList>

        <TabsContent value="reports" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input
                      placeholder="Tìm kiếm dự án, nhóm..."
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
                    <SelectItem value="needs-revision">Cần chỉnh sửa</SelectItem>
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
                      <div className="flex-1 space-y-3">
                        <div>
                          <h3 className="text-lg font-semibold mb-1">{report.projectTitle}</h3>
                          <p className="text-sm text-muted-foreground mb-2">
                            Nhóm: {report.groupName} • GVHD: {report.supervisor}
                          </p>
                          <div className="flex items-center gap-2 mb-3">
                            <Badge className={statusConfig[report.status].color}>
                              {getStatusIcon(report.status)}
                              <span className="ml-1">{statusConfig[report.status].label}</span>
                            </Badge>
                            <Badge variant="outline">{report.reportPeriod}</Badge>
                            {report.rating && (
                              <Badge variant="secondary">
                                ⭐ {report.rating}/5
                              </Badge>
                            )}
                          </div>
                        </div>

                        {/* Progress Section */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <p className="text-sm font-medium mb-1">Tiến độ tổng thể</p>
                            <div className="flex items-center space-x-2">
                              <Progress value={report.overallProgress} className="flex-1 h-2" />
                              <span className={`text-sm font-medium ${getProgressColor(report.overallProgress)}`}>
                                {report.overallProgress}%
                              </span>
                            </div>
                          </div>
                          <div>
                            <p className="text-sm font-medium mb-1">Nhiệm vụ</p>
                            <p className="text-sm">
                              <span className="font-medium">{report.tasksCompleted}</span>
                              <span className="text-muted-foreground">/{report.totalTasks}</span>
                            </p>
                          </div>
                          <div>
                            <p className="text-sm font-medium mb-1">Tiến độ tuần</p>
                            <p className="text-sm">
                              <span className="font-medium text-blue-600">+{report.weeklyProgress}%</span>
                            </p>
                          </div>
                        </div>

                        {/* Feedback */}
                        {report.feedback && (
                          <div className="bg-muted/50 rounded-md p-3">
                            <p className="text-sm font-medium mb-1">Phản hồi từ giảng viên:</p>
                            <p className="text-sm text-muted-foreground">{report.feedback}</p>
                          </div>
                        )}

                        {/* Meta info */}
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center">
                              <Calendar className="size-3 mr-1" />
                              <span>Nộp: {new Date(report.submittedAt).toLocaleDateString('vi-VN')}</span>
                            </div>
                            {report.attachments.length > 0 && (
                              <div className="flex items-center">
                                <FileText className="size-3 mr-1" />
                                <span>{report.attachments.length} file đính kèm</span>
                              </div>
                            )}
                          </div>
                        </div>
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
                              <DialogTitle className="text-xl">{selectedReport?.projectTitle}</DialogTitle>
                              <DialogDescription>
                                Báo cáo tiến độ {selectedReport?.reportPeriod} - {selectedReport?.groupName}
                              </DialogDescription>
                            </DialogHeader>
                            
                            {selectedReport && (
                              <div className="space-y-6 mt-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  <div className="space-y-2">
                                    <div className="flex justify-between">
                                      <span className="text-sm text-muted-foreground">Nhóm:</span>
                                      <span className="font-medium">{selectedReport.groupName}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-sm text-muted-foreground">GVHD:</span>
                                      <span className="font-medium">{selectedReport.supervisor}</span>
                                    </div>
                                  </div>
                                  <div className="space-y-2">
                                    <div className="flex justify-between">
                                      <span className="text-sm text-muted-foreground">Ngày nộp:</span>
                                      <span className="font-medium">{new Date(selectedReport.submittedAt).toLocaleDateString('vi-VN')}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-sm text-muted-foreground">Trạng thái:</span>
                                      <Badge className={statusConfig[selectedReport.status].color}>
                                        {statusConfig[selectedReport.status].label}
                                      </Badge>
                                    </div>
                                  </div>
                                </div>

                                <Card>
                                  <CardHeader>
                                    <CardTitle>Tổng quan tiến độ</CardTitle>
                                  </CardHeader>
                                  <CardContent>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                      <div className="text-center">
                                        <p className="text-2xl font-bold text-blue-600">{selectedReport.overallProgress}%</p>
                                        <p className="text-sm text-muted-foreground">Tiến độ tổng thể</p>
                                        <Progress value={selectedReport.overallProgress} className="mt-2" />
                                      </div>
                                      <div className="text-center">
                                        <p className="text-2xl font-bold text-green-600">{selectedReport.tasksCompleted}</p>
                                        <p className="text-sm text-muted-foreground">Hoàn thành / {selectedReport.totalTasks} nhiệm vụ</p>
                                      </div>
                                      <div className="text-center">
                                        <p className="text-2xl font-bold text-purple-600">+{selectedReport.weeklyProgress}%</p>
                                        <p className="text-sm text-muted-foreground">Tiến độ tuần này</p>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>

                                {selectedReport.feedback && (
                                  <Card>
                                    <CardHeader>
                                      <CardTitle>💬 Phản hồi từ giảng viên</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                      <p className="text-sm leading-relaxed">{selectedReport.feedback}</p>
                                    </CardContent>
                                  </Card>
                                )}
                              </div>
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
                              <AlertTriangle className="size-4 mr-2" />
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
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="size-5 mr-2 text-red-500" />
                Nhóm gần hết hạn nộp báo cáo
              </CardTitle>
              <CardDescription>Các nhóm cần chú ý đặc biệt</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { 
                    group: 'Machine Learning Team', 
                    project: 'Hệ thống phân tích cảm xúc', 
                    deadline: '2024-02-01',
                    daysLeft: 3
                  },
                  { 
                    group: 'Data Science Lab', 
                    project: 'Dự đoán xu hướng thị trường', 
                    deadline: '2024-02-02',
                    daysLeft: 4
                  }
                ].map((item, index) => (
                  <div key={index} className="p-4 rounded-lg border-l-4 border-red-500 bg-red-50">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">{item.group}</h4>
                        <p className="text-sm text-muted-foreground">{item.project}</p>
                        <span className="text-xs bg-white px-2 py-1 rounded">
                          Còn {item.daysLeft} ngày
                        </span>
                      </div>
                      <Badge variant="destructive">Rất gấp</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="size-5 mr-2 text-blue-500" />
                  Tổng quan nhóm
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Tổng số nhóm:</span>
                  <span className="font-medium">{reports.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Đang thực hiện:</span>
                  <span className="font-medium text-blue-600">
                    {reports.filter(r => r.overallProgress < 100).length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Tiến độ chậm:</span>
                  <span className="font-medium text-red-600">
                    {reports.filter(r => r.overallProgress < 40).length}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="size-5 mr-2 text-green-500" />
                  Tiến độ tổng thể
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">
                    {Math.round(reports.reduce((acc, r) => acc + r.overallProgress, 0) / reports.length)}%
                  </p>
                  <p className="text-sm text-muted-foreground">Tiến độ trung bình</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertTriangle className="size-5 mr-2 text-yellow-500" />
                  Cảnh báo
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="text-sm font-medium text-red-800 mb-1">Cần chú ý ngay</p>
                  <p className="text-xs text-red-600">
                    {reports.filter(r => r.overallProgress < 30).length} nhóm có tiến độ thấp
                  </p>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-sm font-medium text-blue-800 mb-1">Cần duyệt</p>
                  <p className="text-xs text-blue-600">
                    {reports.filter(r => r.status === 'submitted').length} báo cáo chờ duyệt
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Empty State */}
      {filteredReports.length === 0 && (
        <div className="text-center py-12">
          <FileText className="size-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">Không có báo cáo nào</h3>
          <p className="text-muted-foreground">
            {searchQuery ? 'Không tìm thấy báo cáo phù hợp với bộ lọc.' : 'Chưa có báo cáo tiến độ nào.'}
          </p>
        </div>
      )}
    </div>
  );
}
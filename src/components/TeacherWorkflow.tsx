import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  FileText, 
  Star, 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  MessageSquare,
  Eye,
  Edit,
  Send,
  Download,
  Upload,
  BookOpen,
  GraduationCap,
  TrendingUp,
  Award,
  Plus,
  CalendarIcon
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Slider } from './ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar as CalendarComponent } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { toast } from "sonner@2.0.3";

interface Student {
  id: string;
  name: string;
  studentId: string;
  email: string;
  avatar?: string;
  topicTitle: string;
  groupMembers: string[];
  progress: number;
  lastReport: string;
  status: 'on_track' | 'behind' | 'at_risk';
  weeklyReports: number;
  submissions: number;
  averageGrade: number;
}

interface Group {
  id: string;
  name: string;
  leader: string;
  members: string[];
  topicTitle: string;
  progress: number;
}

interface Assignment {
  id: string;
  title: string;
  description: string;
  type: 'weekly_report' | 'submission';
  dueDate: Date;
  targetGroups: string[];
  createdBy: string;
  createdAt: string;
}

const mockGroups: Group[] = [
  {
    id: '1',
    name: 'Nhóm A',
    leader: 'Nguyễn Văn A',
    members: ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C'],
    topicTitle: 'Hệ thống quản lý thư viện số',
    progress: 85
  },
  {
    id: '2', 
    name: 'Nhóm D',
    leader: 'Trần Thị D',
    members: ['Trần Thị D', 'Phạm Văn E'],
    topicTitle: 'Ứng dụng mobile quản lý tài chính',
    progress: 60
  },
  {
    id: '3',
    name: 'Nhóm F',
    leader: 'Lê Văn F',
    members: ['Lê Văn F', 'Nguyễn Thị G', 'Hoàng Văn H'],
    topicTitle: 'Chatbot AI hỗ trợ học tập',
    progress: 40
  }
];

const mockStudents: Student[] = [
  {
    id: '1',
    name: 'Nguyễn Văn A',
    studentId: '20210001',
    email: 'nguyenvana@email.com',
    topicTitle: 'Hệ thống quản lý thư viện số',
    groupMembers: ['Trần Thị B', 'Lê Văn C'],
    progress: 85,
    lastReport: '2024-01-15',
    status: 'on_track',
    weeklyReports: 6,
    submissions: 3,
    averageGrade: 8.5
  },
  {
    id: '2',
    name: 'Trần Thị D',
    studentId: '20210002',
    email: 'tranthid@email.com',
    topicTitle: 'Ứng dụng mobile quản lý tài chính',
    groupMembers: ['Phạm Văn E'],
    progress: 60,
    lastReport: '2024-01-10',
    status: 'behind',
    weeklyReports: 4,
    submissions: 2,
    averageGrade: 7.2
  },
  {
    id: '3',
    name: 'Lê Văn F',
    studentId: '20210003',
    email: 'levanf@email.com',
    topicTitle: 'Chatbot AI hỗ trợ học tập',
    groupMembers: ['Nguyễn Thị G', 'Hoàng Văn H'],
    progress: 40,
    lastReport: '2024-01-05',
    status: 'at_risk',
    weeklyReports: 3,
    submissions: 1,
    averageGrade: 6.5
  }
];

export function TeacherWorkflow() {
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isCreateAssignmentOpen, setIsCreateAssignmentOpen] = useState(false);
  const [assignmentType, setAssignmentType] = useState<'weekly_report' | 'submission'>('weekly_report');
  const [assignmentTitle, setAssignmentTitle] = useState('');
  const [assignmentDescription, setAssignmentDescription] = useState('');
  const [assignmentDueDate, setAssignmentDueDate] = useState<Date | undefined>(new Date());
  const [selectedTargetGroups, setSelectedTargetGroups] = useState<string[]>([]);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('vi-VN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleCreateAssignment = () => {
    if (!assignmentTitle || !assignmentDescription || !assignmentDueDate || selectedTargetGroups.length === 0) {
      toast.error("Vui lòng điền đầy đủ thông tin");
      return;
    }

    const newAssignment: Assignment = {
      id: Date.now().toString(),
      title: assignmentTitle,
      description: assignmentDescription,
      type: assignmentType,
      dueDate: assignmentDueDate,
      targetGroups: selectedTargetGroups,
      createdBy: 'Giảng viên',
      createdAt: new Date().toISOString()
    };

    setIsCreateAssignmentOpen(false);
    setAssignmentTitle('');
    setAssignmentDescription('');
    setAssignmentDueDate(new Date());
    setSelectedTargetGroups([]);
    
    toast.success(`Đã tạo ${assignmentType === 'weekly_report' ? 'báo cáo tuần' : 'bài nộp'} thành công`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on_track': return 'text-green-600 bg-green-100';
      case 'behind': return 'text-yellow-600 bg-yellow-100';
      case 'at_risk': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'on_track': return 'Đúng tiến độ';
      case 'behind': return 'Chậm tiến độ';
      case 'at_risk': return 'Rủi ro cao';
      default: return 'Không xác định';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Quản lý sinh viên hướng dẫn</h1>
        <p className="text-muted-foreground">Theo dõi tiến độ và đánh giá sinh viên</p>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="students">Sinh viên</TabsTrigger>
          <TabsTrigger value="reports">Báo cáo tuần</TabsTrigger>
          <TabsTrigger value="submissions">Nộp bài</TabsTrigger>
          <TabsTrigger value="statistics">Thống kê</TabsTrigger>
        </TabsList>

        {/* Tab Tổng quan */}
        <TabsContent value="overview" className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Tổng quan nhóm hướng dẫn</h2>
            <div className="flex space-x-2">
              <Button onClick={() => {
                setAssignmentType('weekly_report');
                setIsCreateAssignmentOpen(true);
              }}>
                <Plus className="size-4 mr-2" />
                Tạo báo cáo tuần
              </Button>
              <Button onClick={() => {
                setAssignmentType('submission');
                setIsCreateAssignmentOpen(true);
              }}>
                <Plus className="size-4 mr-2" />
                Tạo bài nộp
              </Button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mockGroups.map((group) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ y: -2 }}
                className="group cursor-pointer"
                onClick={() => setSelectedGroup(group)}
              >
                <Card className="hover:shadow-md transition-all duration-200 border-2 hover:border-primary/20">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{group.name}</CardTitle>
                        <CardDescription className="mt-1">
                          Nhóm trưởng: {group.leader}
                        </CardDescription>
                      </div>
                      <Badge className={getStatusColor(group.progress >= 70 ? 'on_track' : group.progress >= 50 ? 'behind' : 'at_risk')}>
                        {group.progress >= 70 ? 'Tốt' : group.progress >= 50 ? 'Trung bình' : 'Cần hỗ trợ'}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium text-sm mb-2">{group.topicTitle}</h4>
                      <p className="text-sm text-muted-foreground">
                        Thành viên: {group.members.join(', ')}
                      </p>
                    </div>
                    
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">Tiến độ</span>
                        <span className="text-sm font-medium">{group.progress}%</span>
                      </div>
                      <Progress value={group.progress} className="h-2" />
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-muted-foreground">
                        <Users className="size-4 mr-1" />
                        {group.members.length} thành viên
                      </div>
                      <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <Eye className="size-4 mr-2" />
                        Chi tiết
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Nhóm cần chú ý</CardTitle>
              <CardDescription>Những nhóm gần hết hạn nộp báo cáo hoặc có tiến độ chậm</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockGroups.filter(g => g.progress < 70).map((group) => (
                  <div key={group.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{group.name}</h4>
                      <p className="text-sm text-muted-foreground">{group.topicTitle}</p>
                    </div>
                    <div className="text-right">
                      <Badge className={getStatusColor(group.progress >= 50 ? 'behind' : 'at_risk')}>
                        {group.progress}% hoàn thành
                      </Badge>
                      <p className="text-sm text-muted-foreground mt-1">
                        Chưa nộp báo cáo tuần 7
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab Sinh viên */}
        <TabsContent value="students" className="space-y-4">
          <h2 className="text-xl font-semibold">Danh sách sinh viên</h2>
          
          <div className="grid gap-4">
            {mockStudents.map((student) => (
              <motion.div
                key={student.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="group"
              >
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4">
                        <Avatar className="size-12">
                          <AvatarImage src={student.avatar} />
                          <AvatarFallback>
                            {student.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="space-y-2">
                          <div>
                            <h3 className="text-lg font-semibold">{student.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {student.studentId} • {student.email}
                            </p>
                          </div>
                          <div>
                            <h4 className="font-medium text-sm">{student.topicTitle}</h4>
                            <p className="text-sm text-muted-foreground">
                              Nhóm: {student.groupMembers.join(', ')}
                            </p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <Badge className={getStatusColor(student.status)}>
                            {getStatusText(student.status)}
                          </Badge>
                          <div className="mt-2 space-y-1 text-sm">
                            <div>Tiến độ: {student.progress}%</div>
                            <div className="flex items-center">
                              <Star className="size-3 text-yellow-500 mr-1" />
                              {student.averageGrade.toFixed(1)}
                            </div>
                          </div>
                        </div>
                        
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setSelectedStudent(student)}
                        >
                          <Eye className="size-4 mr-2" />
                          Chi tiết
                        </Button>
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm">Tiến độ hoàn thành</span>
                        <span className="text-sm font-medium">{student.progress}%</span>
                      </div>
                      <Progress value={student.progress} className="h-2" />
                    </div>
                    
                    <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <FileText className="size-4 mr-1" />
                          {student.weeklyReports} báo cáo
                        </div>
                        <div className="flex items-center">
                          <Upload className="size-4 mr-1" />
                          {student.submissions} bài nộp
                        </div>
                      </div>
                      <div>
                        Báo cáo gần nhất: {new Date(student.lastReport).toLocaleDateString('vi-VN')}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Tab Báo cáo tuần */}
        <TabsContent value="reports" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Báo cáo tuần</h2>
            <Button onClick={() => {
              setAssignmentType('weekly_report');
              setIsCreateAssignmentOpen(true);
            }}>
              <Plus className="size-4 mr-2" />
              Tạo báo cáo tuần mới
            </Button>
          </div>
          
          <div className="space-y-4">
            {[
              {
                student: 'Nguyễn Văn A',
                week: 6,
                title: 'Báo cáo tuần 6: Tích hợp API',
                submittedAt: '2024-01-15',
                progress: 85,
                status: 'pending'
              },
              {
                student: 'Trần Thị D',
                week: 5,
                title: 'Báo cáo tuần 5: Giao diện mobile',
                submittedAt: '2024-01-14',
                progress: 60,
                status: 'reviewed'
              }
            ].map((report, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{report.title}</CardTitle>
                      <CardDescription>
                        {report.student} • Nộp ngày {new Date(report.submittedAt).toLocaleDateString('vi-VN')}
                      </CardDescription>
                    </div>
                    <Badge variant="outline">Tuần {report.week}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">Tiến độ báo cáo</span>
                      <span className="text-sm font-medium">{report.progress}%</span>
                    </div>
                    <Progress value={report.progress} className="h-2" />
                  </div>
                  
                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="size-4 mr-2" />
                      Xem chi tiết
                    </Button>
                    <Button variant="outline" size="sm">
                      <MessageSquare className="size-4 mr-2" />
                      Phản hồi
                    </Button>
                    {report.status === 'pending' && (
                      <Button size="sm">
                        <Star className="size-4 mr-2" />
                        Đánh giá
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Tab Nộp bài */}
        <TabsContent value="submissions" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Quản lý nộp bài</h2>
            <Button onClick={() => {
              setAssignmentType('submission');
              setIsCreateAssignmentOpen(true);
            }}>
              <Plus className="size-4 mr-2" />
              Tạo bài nộp mới
            </Button>
          </div>
          
          <div className="space-y-4">
            {[
              {
                student: 'Nguyễn Văn A',
                submission: 'Báo cáo chương 3',
                submittedAt: '2024-01-10',
                status: 'pending',
                dueDate: '2024-01-20'
              },
              {
                student: 'Trần Thị D',
                submission: 'Source code v2.0',
                submittedAt: '2024-01-12',
                status: 'pending',
                dueDate: '2024-01-22'
              },
              {
                student: 'Lê Văn F',
                submission: 'Thiết kế giao diện',
                submittedAt: '2024-01-08',
                status: 'evaluated',
                grade: 7.5,
                dueDate: '2024-01-18'
              }
            ].map((item, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{item.submission}</h4>
                      <p className="text-sm text-muted-foreground">
                        {item.student} • Nộp: {new Date(item.submittedAt).toLocaleDateString('vi-VN')} • 
                        Hạn: {new Date(item.dueDate).toLocaleDateString('vi-VN')}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      {item.status === 'evaluated' && item.grade && (
                        <div className="flex items-center text-green-600">
                          <Star className="size-4 mr-1" />
                          {item.grade}/10
                        </div>
                      )}
                      <Badge className={item.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}>
                        {item.status === 'pending' ? 'Chờ đánh giá' : 'Đã đánh giá'}
                      </Badge>
                      <Button variant="outline" size="sm">
                        {item.status === 'pending' ? 'Đánh giá' : 'Xem chi tiết'}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Tab Thống kê */}
        <TabsContent value="statistics" className="space-y-4">
          <h2 className="text-xl font-semibold">Thống kê tổng quan</h2>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Users className="size-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-bold">{mockStudents.length}</div>
                    <div className="text-sm text-muted-foreground">Sinh viên hướng dẫn</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="size-8 text-green-600" />
                  <div>
                    <div className="text-2xl font-bold">
                      {Math.round(mockStudents.reduce((acc, s) => acc + s.progress, 0) / mockStudents.length)}%
                    </div>
                    <div className="text-sm text-muted-foreground">Tiến độ trung bình</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Star className="size-8 text-yellow-600" />
                  <div>
                    <div className="text-2xl font-bold">
                      {(mockStudents.reduce((acc, s) => acc + s.averageGrade, 0) / mockStudents.length).toFixed(1)}
                    </div>
                    <div className="text-sm text-muted-foreground">Điểm trung bình</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="size-8 text-purple-600" />
                  <div>
                    <div className="text-2xl font-bold">
                      {mockStudents.filter(s => s.status === 'on_track').length}
                    </div>
                    <div className="text-sm text-muted-foreground">Đúng tiến độ</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Phân bố trạng thái sinh viên</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>Đúng tiến độ</span>
                  </div>
                  <span className="font-medium">{mockStudents.filter(s => s.status === 'on_track').length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span>Chậm tiến độ</span>
                  </div>
                  <span className="font-medium">{mockStudents.filter(s => s.status === 'behind').length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span>Rủi ro cao</span>
                  </div>
                  <span className="font-medium">{mockStudents.filter(s => s.status === 'at_risk').length}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Create Assignment Dialog */}
      <Dialog open={isCreateAssignmentOpen} onOpenChange={setIsCreateAssignmentOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              Tạo {assignmentType === 'weekly_report' ? 'báo cáo tuần' : 'bài nộp'} mới
            </DialogTitle>
            <DialogDescription>
              Tạo yêu cầu {assignmentType === 'weekly_report' ? 'báo cáo tuần' : 'nộp bài'} cho các nhóm sinh viên
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div>
              <Label>Tiêu đề</Label>
              <Input
                value={assignmentTitle}
                onChange={(e) => setAssignmentTitle(e.target.value)}
                placeholder={`Nhập tiêu đề ${assignmentType === 'weekly_report' ? 'báo cáo tuần' : 'bài nộp'}...`}
              />
            </div>
            
            <div>
              <Label>Mô tả chi tiết</Label>
              <Textarea
                value={assignmentDescription}
                onChange={(e) => setAssignmentDescription(e.target.value)}
                placeholder="Mô tả yêu cầu chi tiết..."
                rows={4}
              />
            </div>
            
            <div>
              <Label>Hạn nộp</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left font-normal">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {assignmentDueDate ? formatDate(assignmentDueDate) : "Chọn ngày"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <CalendarComponent
                    mode="single"
                    selected={assignmentDueDate}
                    onSelect={setAssignmentDueDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            
            <div>
              <Label>Nhóm đích</Label>
              <Select
                onValueChange={(value) => {
                  if (value === 'all') {
                    setSelectedTargetGroups(mockGroups.map(g => g.id));
                  } else {
                    setSelectedTargetGroups(prev => 
                      prev.includes(value) 
                        ? prev.filter(id => id !== value)
                        : [...prev, value]
                    );
                  }
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Chọn nhóm..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả nhóm</SelectItem>
                  {mockGroups.map((group) => (
                    <SelectItem key={group.id} value={group.id}>
                      {group.name} - {group.leader}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              {selectedTargetGroups.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedTargetGroups.map(groupId => {
                    const group = mockGroups.find(g => g.id === groupId);
                    return group ? (
                      <Badge key={groupId} variant="secondary">
                        {group.name}
                      </Badge>
                    ) : null;
                  })}
                </div>
              )}
            </div>
            
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsCreateAssignmentOpen(false)}>
                Hủy
              </Button>
              <Button onClick={handleCreateAssignment}>
                <Send className="size-4 mr-2" />
                Tạo {assignmentType === 'weekly_report' ? 'báo cáo tuần' : 'bài nộp'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Group Detail Dialog */}
      {selectedGroup && (
        <Dialog open={!!selectedGroup} onOpenChange={() => setSelectedGroup(null)}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Chi tiết nhóm {selectedGroup.name}</DialogTitle>
              <DialogDescription>
                Thông tin chi tiết và quản lý nhóm {selectedGroup.leader}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Tên nhóm</Label>
                  <div className="font-medium">{selectedGroup.name}</div>
                </div>
                <div>
                  <Label>Nhóm trưởng</Label>
                  <div className="font-medium">{selectedGroup.leader}</div>
                </div>
                <div className="col-span-2">
                  <Label>Đề tài</Label>
                  <div className="font-medium">{selectedGroup.topicTitle}</div>
                </div>
              </div>
              
              <div>
                <Label>Thành viên nhóm</Label>
                <div className="mt-2 space-y-2">
                  {selectedGroup.members.map((member, index) => (
                    <div key={index} className="flex items-center p-2 border rounded">
                      <Avatar className="size-8 mr-3">
                        <AvatarFallback>{member.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{member}</div>
                        {member === selectedGroup.leader && (
                          <Badge variant="secondary" className="text-xs">Nhóm trưởng</Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <Label>Tiến độ hoàn thành</Label>
                <div className="mt-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm">Tổng tiến độ</span>
                    <span className="text-sm font-medium">{selectedGroup.progress}%</span>
                  </div>
                  <Progress value={selectedGroup.progress} className="h-3" />
                </div>
              </div>
              
              <div className="flex justify-end">
                <Button onClick={() => setSelectedGroup(null)}>
                  Đóng
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Student Detail Dialog */}
      {selectedStudent && (
        <Dialog open={!!selectedStudent} onOpenChange={() => setSelectedStudent(null)}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>Chi tiết sinh viên</DialogTitle>
              <DialogDescription>
                Thông tin chi tiết và tiến độ của {selectedStudent.name}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Họ tên</Label>
                  <div className="font-medium">{selectedStudent.name}</div>
                </div>
                <div>
                  <Label>Mã số sinh viên</Label>
                  <div className="font-medium">{selectedStudent.studentId}</div>
                </div>
                <div>
                  <Label>Email</Label>
                  <div className="font-medium">{selectedStudent.email}</div>
                </div>
                <div>
                  <Label>Trạng thái</Label>
                  <Badge className={getStatusColor(selectedStudent.status)}>
                    {getStatusText(selectedStudent.status)}
                  </Badge>
                </div>
              </div>
              
              <div>
                <Label>Đề tài</Label>
                <div className="font-medium">{selectedStudent.topicTitle}</div>
              </div>
              
              <div>
                <Label>Tiến độ hoàn thành</Label>
                <div className="mt-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm">Tổng tiến độ</span>
                    <span className="text-sm font-medium">{selectedStudent.progress}%</span>
                  </div>
                  <Progress value={selectedStudent.progress} className="h-3" />
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-4 border rounded">
                  <div className="text-2xl font-bold text-blue-600">{selectedStudent.weeklyReports}</div>
                  <div className="text-sm text-muted-foreground">Báo cáo tuần</div>
                </div>
                <div className="p-4 border rounded">
                  <div className="text-2xl font-bold text-green-600">{selectedStudent.submissions}</div>
                  <div className="text-sm text-muted-foreground">Bài nộp</div>
                </div>
                <div className="p-4 border rounded">
                  <div className="text-2xl font-bold text-yellow-600">{selectedStudent.averageGrade.toFixed(1)}</div>
                  <div className="text-sm text-muted-foreground">Điểm TB</div>
                </div>
              </div>
              
              <div className="flex justify-end">
                <Button onClick={() => setSelectedStudent(null)}>
                  Đóng
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
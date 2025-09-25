import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  FileText, 
  Upload, 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  User,
  Mail,
  Phone,
  School,
  BookOpen,
  Star,
  MessageSquare,
  Send,
  Edit,
  Trash2,
  UserPlus,
  Lock,
  Unlock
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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { toast } from "sonner@2.0.3";

interface GroupMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  studentId: string;
  avatar?: string;
  role: 'leader' | 'member';
}

interface WeeklyReport {
  id: string;
  week: number;
  title: string;
  content: string;
  progress: number;
  issues: string;
  nextWeekPlan: string;
  submittedAt: string;
  feedback?: string;
  rating?: number;
  canEdit: boolean;
  canDelete: boolean;
  status: 'editable' | 'submitted' | 'reviewed';
  teacherAllowEdit?: boolean;
}

interface Submission {
  id: string;
  title: string;
  description: string;
  files: { name: string; size: string; type: string }[];
  submittedAt: string;
  status: 'pending' | 'approved' | 'needs_revision';
  feedback?: string;
  grade?: number;
  canEdit: boolean;
  canDelete: boolean;
  teacherAllowEdit?: boolean;
}

const mockGroupMembers: GroupMember[] = [
  {
    id: '1',
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@email.com',
    phone: '0123456789',
    studentId: '20210001',
    role: 'leader'
  },
  {
    id: '2',
    name: 'Trần Thị B',
    email: 'tranthib@email.com',
    phone: '0123456790',
    studentId: '20210002',
    role: 'member'
  },
  {
    id: '3',
    name: 'Lê Văn C',
    email: 'levanc@email.com',
    phone: '0123456791',
    studentId: '20210003',
    role: 'member'
  }
];

const mockWeeklyReports: WeeklyReport[] = [
  {
    id: '1',
    week: 5,
    title: 'Báo cáo tuần 5: Hoàn thiện giao diện',
    content: 'Đã hoàn thành 80% giao diện quản lý người dùng và dashboard analytics.',
    progress: 80,
    issues: 'Gặp khó khăn trong việc tích hợp API authentication',
    nextWeekPlan: 'Hoàn thiện API integration và bắt đầu testing',
    submittedAt: '2024-01-15',
    feedback: 'Tiến độ tốt, cần tăng cường testing',
    rating: 8,
    canEdit: false,
    canDelete: false,
    status: 'reviewed',
    teacherAllowEdit: true
  },
  {
    id: '2',
    week: 4,
    title: 'Báo cáo tuần 4: Phát triển backend',
    content: 'Xây dựng API cho module quản lý sách và người dùng.',
    progress: 65,
    issues: 'Chưa hoàn thiện được validation cho input',
    nextWeekPlan: 'Hoàn thiện validation và bắt đầu frontend',
    submittedAt: '2024-01-08',
    feedback: 'Cần cải thiện error handling',
    rating: 7,
    canEdit: false,
    canDelete: false,
    status: 'reviewed'
  }
];

const mockSubmissions: Submission[] = [
  {
    id: '1',
    title: 'Báo cáo chương 3',
    description: 'Phân tích và thiết kế hệ thống',
    files: [
      { name: 'chapter3.pdf', size: '2.5MB', type: 'pdf' },
      { name: 'uml_diagrams.png', size: '1.2MB', type: 'image' }
    ],
    submittedAt: '2024-01-10',
    status: 'approved',
    feedback: 'Báo cáo chi tiết và rõ ràng',
    grade: 8.5,
    canEdit: false,
    canDelete: false
  },
  {
    id: '2',
    title: 'Source code giai đoạn 1',
    description: 'Code backend và API documentation',
    files: [
      { name: 'backend.zip', size: '15.3MB', type: 'archive' },
      { name: 'api_docs.pdf', size: '800KB', type: 'pdf' }
    ],
    submittedAt: '2024-01-12',
    status: 'needs_revision',
    feedback: 'Cần bổ sung unit tests và documentation',
    grade: 7,
    canEdit: false,
    canDelete: false,
    teacherAllowEdit: true
  }
];

export function StudentWorkflow() {
  const [groupMembers, setGroupMembers] = useState<GroupMember[]>(mockGroupMembers);
  const [weeklyReports, setWeeklyReports] = useState<WeeklyReport[]>(mockWeeklyReports);
  const [submissions, setSubmissions] = useState<Submission[]>(mockSubmissions);
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isSubmissionOpen, setIsSubmissionOpen] = useState(false);
  
  // Mock current user info
  const currentUser = {
    id: '1',
    role: 'leader' as 'leader' | 'member', // Change to 'member' to test member permissions
    name: 'Nguyễn Văn A'
  };
  
  // System deadlines (would come from teacher/admin settings)
  const systemDeadlines = {
    weeklyReportDeadline: '2024-01-28T23:59:59', // Example: Sunday 23:59
    submissionDeadline: '2024-01-30T23:59:59'
  };
  
  // Group size limit (set by teacher)
  const maxGroupSize = 4;
  
  const [inviteStudentId, setInviteStudentId] = useState('');

  const [newReport, setNewReport] = useState({
    title: '',
    content: '',
    progress: 0,
    issues: '',
    nextWeekPlan: ''
  });

  const [newSubmission, setNewSubmission] = useState({
    title: '',
    description: '',
    files: [] as File[]
  });

  // Check if current user is group leader
  const isGroupLeader = currentUser.role === 'leader';

  // Check if we've reached group size limit
  const isGroupFull = groupMembers.length >= maxGroupSize;

  // Check if deadline has passed
  const isDeadlinePassed = (deadline: string) => {
    return new Date() > new Date(deadline);
  };

  const handleInviteMember = () => {
    if (!inviteStudentId) {
      toast.error("Vui lòng nhập mã số sinh viên");
      return;
    }

    if (!isGroupLeader) {
      toast.error("Chỉ nhóm trưởng mới có thể mời thành viên");
      return;
    }

    if (isGroupFull) {
      toast.error(`Nhóm đã đủ ${maxGroupSize} thành viên`);
      return;
    }

    // In real app, this would send invitation to the student
    toast.success(`Đã gửi lời mời tham gia nhóm tới sinh viên ${inviteStudentId}`);
    setInviteStudentId('');
    setIsInviteOpen(false);
  };

  const handleSubmitReport = () => {
    if (!isGroupLeader) {
      toast.error("Chỉ nhóm trưởng mới có thể nộp báo cáo tuần");
      return;
    }

    if (isDeadlinePassed(systemDeadlines.weeklyReportDeadline)) {
      toast.error("Đã quá hạn nộp báo cáo tuần");
      return;
    }

    if (!newReport.title || !newReport.content) {
      toast.error("Vui lòng điền đầy đủ thông tin báo cáo");
      return;
    }

    const report: WeeklyReport = {
      id: Date.now().toString(),
      week: weeklyReports.length + 1,
      ...newReport,
      submittedAt: new Date().toISOString().split('T')[0],
      canEdit: true,
      canDelete: true,
      status: 'submitted'
    };

    setWeeklyReports(prev => [report, ...prev]);
    setNewReport({ title: '', content: '', progress: 0, issues: '', nextWeekPlan: '' });
    setIsReportOpen(false);
    toast.success("Đã nộp báo cáo tuần");
  };

  const handleSubmitAssignment = () => {
    if (!isGroupLeader) {
      toast.error("Chỉ nhóm trưởng mới có thể nộp bài");
      return;
    }

    if (isDeadlinePassed(systemDeadlines.submissionDeadline)) {
      toast.error("Đã quá hạn nộp bài");
      return;
    }

    if (!newSubmission.title || !newSubmission.description) {
      toast.error("Vui lòng điền đầy đủ thông tin bài nộp");
      return;
    }

    const submission: Submission = {
      id: Date.now().toString(),
      ...newSubmission,
      files: newSubmission.files.map(f => ({
        name: f.name,
        size: (f.size / 1024 / 1024).toFixed(1) + 'MB',
        type: f.type.split('/')[1] || 'file'
      })),
      submittedAt: new Date().toISOString().split('T')[0],
      status: 'pending',
      canEdit: true,
      canDelete: true
    };

    setSubmissions(prev => [submission, ...prev]);
    setNewSubmission({ title: '', description: '', files: [] });
    setIsSubmissionOpen(false);
    toast.success("Đã nộp bài thành công");
  };

  const handleEditReport = (reportId: string) => {
    const report = weeklyReports.find(r => r.id === reportId);
    if (!report) return;

    if (!isGroupLeader) {
      toast.error("Chỉ nhóm trưởng mới có thể sửa báo cáo");
      return;
    }

    if (!report.canEdit && !report.teacherAllowEdit) {
      toast.error("Báo cáo này không thể chỉnh sửa");
      return;
    }

    if (isDeadlinePassed(systemDeadlines.weeklyReportDeadline) && !report.teacherAllowEdit) {
      toast.error("Đã quá hạn chỉnh sửa báo cáo");
      return;
    }

    toast.success("Mở form chỉnh sửa báo cáo");
  };

  const handleDeleteReport = (reportId: string) => {
    const report = weeklyReports.find(r => r.id === reportId);
    if (!report) return;

    if (!isGroupLeader) {
      toast.error("Chỉ nhóm trưởng mới có thể xóa báo cáo");
      return;
    }

    if (!report.canDelete) {
      toast.error("Báo cáo này không thể xóa");
      return;
    }

    if (isDeadlinePassed(systemDeadlines.weeklyReportDeadline)) {
      toast.error("Đã quá hạn xóa báo cáo");
      return;
    }

    setWeeklyReports(prev => prev.filter(r => r.id !== reportId));
    toast.success("Đã xóa báo cáo");
  };

  const handleEditSubmission = (submissionId: string) => {
    const submission = submissions.find(s => s.id === submissionId);
    if (!submission) return;

    if (!isGroupLeader) {
      toast.error("Chỉ nhóm trưởng mới có thể sửa bài nộp");
      return;
    }

    if (!submission.canEdit && !submission.teacherAllowEdit) {
      toast.error("Bài nộp này không thể chỉnh sửa");
      return;
    }

    if (isDeadlinePassed(systemDeadlines.submissionDeadline) && !submission.teacherAllowEdit) {
      toast.error("Đã quá hạn chỉnh sửa bài nộp");
      return;
    }

    toast.success("Mở form chỉnh sửa bài nộp");
  };

  const handleDeleteSubmission = (submissionId: string) => {
    const submission = submissions.find(s => s.id === submissionId);
    if (!submission) return;

    if (!isGroupLeader) {
      toast.error("Chỉ nhóm trưởng mới có thể xóa bài nộp");
      return;
    }

    if (!submission.canDelete) {
      toast.error("Bài nộp này không thể xóa");
      return;
    }

    if (isDeadlinePassed(systemDeadlines.submissionDeadline)) {
      toast.error("Đã quá hạn xóa bài nộp");
      return;
    }

    setSubmissions(prev => prev.filter(s => s.id !== submissionId));
    toast.success("Đã xóa bài nộp");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'text-green-600 bg-green-100';
      case 'needs_revision': return 'text-yellow-600 bg-yellow-100';
      case 'pending': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'approved': return 'Đã duyệt';
      case 'needs_revision': return 'Cần sửa';
      case 'pending': return 'Chờ duyệt';
      default: return 'Không xác định';
    }
  };

  const getReportStatusColor = (status: string) => {
    switch (status) {
      case 'editable': return 'text-blue-600 bg-blue-100';
      case 'submitted': return 'text-orange-600 bg-orange-100';
      case 'reviewed': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getReportStatusText = (status: string) => {
    switch (status) {
      case 'editable': return 'Có thể sửa';
      case 'submitted': return 'Đã nộp';
      case 'reviewed': return 'Đã xem xét';
      default: return 'Không xác định';
    }
  };

  // Calculate progress based on reports and submissions
  const calculateProgress = () => {
    const submittedReports = weeklyReports.length;
    const approvedSubmissions = submissions.filter(s => s.status === 'approved').length;
    const totalSubmissions = submissions.length;
    
    // Simple calculation: reports count for 50%, approved submissions for 50%
    const reportScore = Math.min(submittedReports * 10, 50); // Max 50% for reports
    const submissionScore = totalSubmissions > 0 ? (approvedSubmissions / totalSubmissions) * 50 : 0;
    
    return Math.round(reportScore + submissionScore);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Quy trình thực hiện đồ án</h1>
        <p className="text-muted-foreground">
          Quản lý nhóm, báo cáo và nộp bài {!isGroupLeader && '(Chỉ nhóm trưởng có thể thực hiện một số thao tác)'}
        </p>
      </div>

      <Tabs defaultValue="group" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="group">Quản lý nhóm</TabsTrigger>
          <TabsTrigger value="reports">Báo cáo tuần</TabsTrigger>
          <TabsTrigger value="submissions">Nộp bài</TabsTrigger>
          <TabsTrigger value="progress">Tiến độ</TabsTrigger>
        </TabsList>

        <TabsContent value="group" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Thành viên nhóm</h2>
              <p className="text-sm text-muted-foreground">
                {groupMembers.length}/{maxGroupSize} thành viên {isGroupFull && '(Đã đầy)'}
              </p>
            </div>
            {isGroupLeader && !isGroupFull && (
              <Dialog open={isInviteOpen} onOpenChange={setIsInviteOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <UserPlus className="size-4 mr-2" />
                    Mời thành viên
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Mời thành viên mới</DialogTitle>
                    <DialogDescription>
                      Nhập mã số sinh viên để gửi lời mời tham gia nhóm
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="studentId">Mã số sinh viên</Label>
                      <Input
                        id="studentId"
                        value={inviteStudentId}
                        onChange={(e) => setInviteStudentId(e.target.value)}
                        placeholder="20210004"
                      />
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setIsInviteOpen(false)}>
                        Hủy
                      </Button>
                      <Button onClick={handleInviteMember}>
                        Gửi lời mời
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {groupMembers.map((member) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="group"
              >
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <Avatar className="size-10">
                        <AvatarImage src={member.avatar} />
                        <AvatarFallback>
                          {member.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium truncate">{member.name}</h4>
                          {member.role === 'leader' && (
                            <Badge variant="default" className="text-xs">
                              Nhóm trưởng
                            </Badge>
                          )}
                        </div>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center">
                            <School className="size-3 mr-1" />
                            {member.studentId}
                          </div>
                          <div className="flex items-center">
                            <Mail className="size-3 mr-1" />
                            {member.email}
                          </div>
                          {member.phone && (
                            <div className="flex items-center">
                              <Phone className="size-3 mr-1" />
                              {member.phone}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {!isGroupLeader && (
            <div className="flex items-center gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <AlertCircle className="size-4 text-blue-600" />
              <span className="text-sm text-blue-800">
                Chỉ nhóm trưởng có thể mời thêm thành viên vào nhóm
              </span>
            </div>
          )}
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Báo cáo tuần</h2>
              <p className="text-sm text-muted-foreground">
                Hạn nộp: {new Date(systemDeadlines.weeklyReportDeadline).toLocaleString('vi-VN')}
              </p>
            </div>
            {isGroupLeader && !isDeadlinePassed(systemDeadlines.weeklyReportDeadline) && (
              <Dialog open={isReportOpen} onOpenChange={setIsReportOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <FileText className="size-4 mr-2" />
                    Nộp báo cáo
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Báo cáo tuần mới</DialogTitle>
                    <DialogDescription>
                      Báo cáo tiến độ và kế hoạch cho tuần tiếp theo
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="title">Tiêu đề báo cáo</Label>
                      <Input
                        id="title"
                        value={newReport.title}
                        onChange={(e) => setNewReport(prev => ({ ...prev, title: e.target.value }))}
                        placeholder="Báo cáo tuần 6: ..."
                      />
                    </div>
                    <div>
                      <Label htmlFor="content">Nội dung công việc đã làm</Label>
                      <Textarea
                        id="content"
                        value={newReport.content}
                        onChange={(e) => setNewReport(prev => ({ ...prev, content: e.target.value }))}
                        placeholder="Mô tả chi tiết công việc đã hoàn thành..."
                        rows={4}
                      />
                    </div>
                    <div>
                      <Label htmlFor="progress">Tiến độ hoàn thành (%)</Label>
                      <Input
                        id="progress"
                        type="number"
                        min="0"
                        max="100"
                        value={newReport.progress}
                        onChange={(e) => setNewReport(prev => ({ ...prev, progress: parseInt(e.target.value) || 0 }))}
                      />
                      <Progress value={newReport.progress} className="mt-2" />
                    </div>
                    <div>
                      <Label htmlFor="issues">Khó khăn gặp phải</Label>
                      <Textarea
                        id="issues"
                        value={newReport.issues}
                        onChange={(e) => setNewReport(prev => ({ ...prev, issues: e.target.value }))}
                        placeholder="Mô tả các vấn đề, khó khăn..."
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="nextWeekPlan">Kế hoạch tuần tới</Label>
                      <Textarea
                        id="nextWeekPlan"
                        value={newReport.nextWeekPlan}
                        onChange={(e) => setNewReport(prev => ({ ...prev, nextWeekPlan: e.target.value }))}
                        placeholder="Kế hoạch và mục tiêu cho tuần tiếp theo..."
                        rows={3}
                      />
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setIsReportOpen(false)}>
                        Hủy
                      </Button>
                      <Button onClick={handleSubmitReport}>
                        Nộp báo cáo
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>

          <div className="space-y-4">
            {weeklyReports.map((report) => (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{report.title}</CardTitle>
                        <CardDescription>
                          Nộp ngày {new Date(report.submittedAt).toLocaleDateString('vi-VN')}
                        </CardDescription>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline">Tuần {report.week}</Badge>
                        <Badge className={getReportStatusColor(report.status)}>
                          {getReportStatusText(report.status)}
                        </Badge>
                        {report.rating && (
                          <div className="flex items-center">
                            <Star className="size-4 text-yellow-500 mr-1" />
                            <span className="font-medium">{report.rating}/10</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h5 className="font-medium mb-2">Tiến độ hoàn thành</h5>
                      <Progress value={report.progress} className="mb-2" />
                      <span className="text-sm text-muted-foreground">{report.progress}%</span>
                    </div>
                    
                    <div>
                      <h5 className="font-medium mb-2">Công việc đã làm</h5>
                      <p className="text-sm text-muted-foreground">{report.content}</p>
                    </div>

                    {report.issues && (
                      <div>
                        <h5 className="font-medium mb-2">Khó khăn</h5>
                        <p className="text-sm text-muted-foreground">{report.issues}</p>
                      </div>
                    )}

                    <div>
                      <h5 className="font-medium mb-2">Kế hoạch tuần tới</h5>
                      <p className="text-sm text-muted-foreground">{report.nextWeekPlan}</p>
                    </div>

                    {report.feedback && (
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <MessageSquare className="size-4 text-blue-600" />
                          <span className="font-medium text-blue-900">Phản hồi từ GVHD</span>
                        </div>
                        <p className="text-sm text-blue-800">{report.feedback}</p>
                      </div>
                    )}

                    {report.teacherAllowEdit && (
                      <div className="p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <Unlock className="size-4 text-green-600" />
                          <span className="font-medium text-green-900">Được phép chỉnh sửa</span>
                        </div>
                        <p className="text-sm text-green-800">Giảng viên đã cho phép chỉnh sửa báo cáo này</p>
                      </div>
                    )}

                    {isGroupLeader && (
                      <div className="flex gap-2 pt-2">
                        {(report.canEdit || report.teacherAllowEdit) && (
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleEditReport(report.id)}
                          >
                            <Edit className="size-4 mr-2" />
                            Sửa
                          </Button>
                        )}
                        {report.canDelete && !isDeadlinePassed(systemDeadlines.weeklyReportDeadline) && (
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDeleteReport(report.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="size-4 mr-2" />
                            Xóa
                          </Button>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {!isGroupLeader && (
            <div className="flex items-center gap-2 p-3 bg-orange-50 border border-orange-200 rounded-lg">
              <Lock className="size-4 text-orange-600" />
              <span className="text-sm text-orange-800">
                Chỉ nhóm trưởng có thể nộp, sửa và xóa báo cáo tuần
              </span>
            </div>
          )}

          {isDeadlinePassed(systemDeadlines.weeklyReportDeadline) && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="size-4 text-red-600" />
              <span className="text-sm text-red-800">
                Đã quá hạn nộp báo cáo tuần
              </span>
            </div>
          )}
        </TabsContent>

        <TabsContent value="submissions" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Bài nộp</h2>
              <p className="text-sm text-muted-foreground">
                Hạn nộp: {new Date(systemDeadlines.submissionDeadline).toLocaleString('vi-VN')}
              </p>
            </div>
            {isGroupLeader && !isDeadlinePassed(systemDeadlines.submissionDeadline) && (
              <Dialog open={isSubmissionOpen} onOpenChange={setIsSubmissionOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Upload className="size-4 mr-2" />
                    Nộp bài mới
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Nộp bài mới</DialogTitle>
                    <DialogDescription>
                      Nộp báo cáo, source code hoặc tài liệu khác
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="submissionTitle">Tiêu đề</Label>
                      <Input
                        id="submissionTitle"
                        value={newSubmission.title}
                        onChange={(e) => setNewSubmission(prev => ({ ...prev, title: e.target.value }))}
                        placeholder="Báo cáo chương 4, Source code v2.0..."
                      />
                    </div>
                    <div>
                      <Label htmlFor="submissionDesc">Mô tả</Label>
                      <Textarea
                        id="submissionDesc"
                        value={newSubmission.description}
                        onChange={(e) => setNewSubmission(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="Mô tả nội dung bài nộp..."
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="files">Tệp đính kèm</Label>
                      <Input
                        id="files"
                        type="file"
                        multiple
                        onChange={(e) => {
                          const files = Array.from(e.target.files || []);
                          setNewSubmission(prev => ({ ...prev, files }));
                        }}
                        className="file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:bg-primary file:text-primary-foreground"
                      />
                      {newSubmission.files.length > 0 && (
                        <div className="mt-2 space-y-1">
                          {newSubmission.files.map((file, index) => (
                            <div key={index} className="text-sm text-muted-foreground">
                              {file.name} ({(file.size / 1024 / 1024).toFixed(1)}MB)
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline" onClick={() => setIsSubmissionOpen(false)}>
                        Hủy
                      </Button>
                      <Button onClick={handleSubmitAssignment}>
                        Nộp bài
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>

          <div className="space-y-4">
            {submissions.map((submission) => (
              <motion.div
                key={submission.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{submission.title}</CardTitle>
                        <CardDescription>
                          Nộp ngày {new Date(submission.submittedAt).toLocaleDateString('vi-VN')}
                        </CardDescription>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusColor(submission.status)}>
                          {getStatusText(submission.status)}
                        </Badge>
                        {submission.grade && (
                          <div className="flex items-center">
                            <Star className="size-4 text-yellow-500 mr-1" />
                            <span className="font-medium">{submission.grade}/10</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">{submission.description}</p>
                    
                    <div>
                      <h5 className="font-medium mb-2">Tệp đính kèm</h5>
                      <div className="space-y-2">
                        {submission.files.map((file, index) => (
                          <div key={index} className="flex items-center space-x-2 p-2 border rounded">
                            <FileText className="size-4 text-muted-foreground" />
                            <span className="text-sm">{file.name}</span>
                            <span className="text-xs text-muted-foreground">({file.size})</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {submission.feedback && (
                      <div className={`p-3 rounded-lg ${
                        submission.status === 'approved' ? 'bg-green-50' :
                        submission.status === 'needs_revision' ? 'bg-yellow-50' : 'bg-blue-50'
                      }`}>
                        <div className="flex items-center space-x-2 mb-2">
                          <MessageSquare className={`size-4 ${
                            submission.status === 'approved' ? 'text-green-600' :
                            submission.status === 'needs_revision' ? 'text-yellow-600' : 'text-blue-600'
                          }`} />
                          <span className={`font-medium ${
                            submission.status === 'approved' ? 'text-green-900' :
                            submission.status === 'needs_revision' ? 'text-yellow-900' : 'text-blue-900'
                          }`}>Phản hồi từ GVHD</span>
                        </div>
                        <p className={`text-sm ${
                          submission.status === 'approved' ? 'text-green-800' :
                          submission.status === 'needs_revision' ? 'text-yellow-800' : 'text-blue-800'
                        }`}>{submission.feedback}</p>
                      </div>
                    )}

                    {submission.teacherAllowEdit && (
                      <div className="p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <Unlock className="size-4 text-green-600" />
                          <span className="font-medium text-green-900">Được phép chỉnh sửa</span>
                        </div>
                        <p className="text-sm text-green-800">Giảng viên đã cho phép chỉnh sửa bài nộp này</p>
                      </div>
                    )}

                    {isGroupLeader && (
                      <div className="flex gap-2 pt-2">
                        {(submission.canEdit || submission.teacherAllowEdit) && (
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleEditSubmission(submission.id)}
                          >
                            <Edit className="size-4 mr-2" />
                            Sửa
                          </Button>
                        )}
                        {submission.canDelete && !isDeadlinePassed(systemDeadlines.submissionDeadline) && (
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDeleteSubmission(submission.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="size-4 mr-2" />
                            Xóa
                          </Button>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {!isGroupLeader && (
            <div className="flex items-center gap-2 p-3 bg-orange-50 border border-orange-200 rounded-lg">
              <Lock className="size-4 text-orange-600" />
              <span className="text-sm text-orange-800">
                Chỉ nhóm trưởng có thể nộp, sửa và xóa bài nộp
              </span>
            </div>
          )}

          {isDeadlinePassed(systemDeadlines.submissionDeadline) && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle className="size-4 text-red-600" />
              <span className="text-sm text-red-800">
                Đã quá hạn nộp bài
              </span>
            </div>
          )}
        </TabsContent>

        <TabsContent value="progress" className="space-y-4">
          <h2 className="text-xl font-semibold">Tổng quan tiến độ</h2>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Users className="size-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-bold">{groupMembers.length}</div>
                    <div className="text-sm text-muted-foreground">Thành viên</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <FileText className="size-8 text-green-600" />
                  <div>
                    <div className="text-2xl font-bold">{weeklyReports.length}</div>
                    <div className="text-sm text-muted-foreground">Báo cáo tuần</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Upload className="size-8 text-purple-600" />
                  <div>
                    <div className="text-2xl font-bold">{submissions.length}</div>
                    <div className="text-sm text-muted-foreground">Bài nộp</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="size-8 text-orange-600" />
                  <div>
                    <div className="text-2xl font-bold">{calculateProgress()}%</div>
                    <div className="text-sm text-muted-foreground">Tiến độ tổng</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Chi tiết tiến độ</CardTitle>
              <CardDescription>Dựa trên báo cáo tuần và bài nộp đã được duyệt</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Tiến độ tổng thể</span>
                    <span>{calculateProgress()}%</span>
                  </div>
                  <Progress value={calculateProgress()} className="h-3" />
                </div>
                
                <div className="grid md:grid-cols-2 gap-4 mt-6">
                  <div>
                    <h4 className="font-medium mb-3">Báo cáo tuần gần đây</h4>
                    <div className="space-y-2">
                      {weeklyReports.slice(0, 3).map((report) => (
                        <div key={report.id} className="flex items-center justify-between p-2 border rounded">
                          <span className="text-sm">Tuần {report.week}</span>
                          <Badge className={getReportStatusColor(report.status)}>
                            {getReportStatusText(report.status)}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-3">Bài nộp gần đây</h4>
                    <div className="space-y-2">
                      {submissions.slice(0, 3).map((submission) => (
                        <div key={submission.id} className="flex items-center justify-between p-2 border rounded">
                          <span className="text-sm truncate">{submission.title}</span>
                          <Badge className={getStatusColor(submission.status)}>
                            {getStatusText(submission.status)}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
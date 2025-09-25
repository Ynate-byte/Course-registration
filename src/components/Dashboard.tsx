import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  Users, 
  FileText, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  TrendingUp,
  Calendar,
  Target,
  Award
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { MeetingSchedule } from './MeetingSchedule';

interface DashboardProps {
  role: 'student' | 'teacher' | 'admin' | 'company';
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100
    }
  }
};

const progressData = [
  { name: 'Tuần 1', value: 10 },
  { name: 'Tuần 2', value: 25 },
  { name: 'Tuần 3', value: 40 },
  { name: 'Tuần 4', value: 55 },
  { name: 'Tuần 5', value: 70 },
  { name: 'Tuần 6', value: 85 },
];

const topicStats = [
  { name: 'Web Development', value: 35, color: '#8884d8' },
  { name: 'Mobile App', value: 25, color: '#82ca9d' },
  { name: 'AI/ML', value: 20, color: '#ffc658' },
  { name: 'Data Science', value: 15, color: '#ff7300' },
  { name: 'IoT', value: 5, color: '#00ff88' },
];

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#00ff88'];

export function Dashboard({ role }: DashboardProps) {
  const [isMeetingDialogOpen, setIsMeetingDialogOpen] = useState(false);
  const renderStudentDashboard = () => (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dashboard Sinh viên</h1>
            <p className="text-muted-foreground">Theo dõi tiến độ đồ án của bạn</p>
          </div>
          <Button onClick={() => setIsMeetingDialogOpen(true)}>
            <Calendar className="size-4 mr-2" />
            Lịch họp
          </Button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div variants={itemVariants} className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Đồ án hiện tại</CardTitle>
            <BookOpen className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-muted-foreground">
              Hệ thống quản lý thư viện
            </p>
            <Badge variant="secondary" className="mt-2">Đang thực hiện</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tiến độ hoàn thành</CardTitle>
            <Target className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">75%</div>
            <Progress value={75} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">
              12/16 mốc hoàn thành
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Thành viên nhóm</CardTitle>
            <Users className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">
              Nhóm Alpha Team
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Đánh giá GVHD</CardTitle>
            <Award className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8.5</div>
            <p className="text-xs text-muted-foreground">
              Điểm trung bình
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Tiến độ theo tuần</CardTitle>
              <CardDescription>Biểu đồ tiến độ hoàn thành đồ án</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={progressData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#8884d8" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Nhiệm vụ sắp tới</CardTitle>
              <CardDescription>Các công việc cần hoàn thành</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { task: 'Hoàn thiện giao diện quản lý', due: '3 ngày', priority: 'high' },
                  { task: 'Viết báo cáo chương 3', due: '1 tuần', priority: 'medium' },
                  { task: 'Chuẩn bị slide thuyết trình', due: '2 tuần', priority: 'low' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{item.task}</p>
                      <p className="text-sm text-muted-foreground">Còn {item.due}</p>
                    </div>
                    <Badge variant={item.priority === 'high' ? 'destructive' : item.priority === 'medium' ? 'default' : 'secondary'}>
                      {item.priority === 'high' ? 'Cao' : item.priority === 'medium' ? 'Trung bình' : 'Thấp'}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );

  const renderTeacherDashboard = () => (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dashboard Giảng viên</h1>
            <p className="text-muted-foreground">Quản lý sinh viên và đề tài hướng dẫn</p>
          </div>
          <Button>
            <FileText className="size-4 mr-2" />
            Tạo đề tài mới
          </Button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div variants={itemVariants} className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sinh viên hướng dẫn</CardTitle>
            <Users className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              +2 so với học kỳ trước
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Đề tài đã duyệt</CardTitle>
            <CheckCircle className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">
              3 đề tài chờ duyệt
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Cần xem xét</CardTitle>
            <AlertTriangle className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">
              Báo cáo và đăng ký mới
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Điểm trung bình</CardTitle>
            <TrendingUp className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8.2</div>
            <p className="text-xs text-muted-foreground">
              Điểm đồ án của sinh viên
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Trạng thái sinh viên</CardTitle>
              <CardDescription>Phân bố theo tiến độ</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={[
                  { status: 'Đúng tiến độ', count: 7, color: '#22c55e' },
                  { status: 'Chậm tiến độ', count: 3, color: '#f59e0b' },
                  { status: 'Rủi ro cao', count: 2, color: '#ef4444' },
                ]}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="status" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Yêu cầu cần xử lý</CardTitle>
              <CardDescription>Danh sách công việc ưu tiên</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { request: 'Phê duyệt đề tài "AI Chatbot"', student: 'Nguyễn Văn A', priority: 'high' },
                  { request: 'Xem báo cáo tuần 5', student: 'Trần Thị B', priority: 'medium' },
                  { request: 'Phản hồi câu hỏi Kanban', student: 'Lê Văn C', priority: 'low' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{item.request}</p>
                      <p className="text-sm text-muted-foreground">{item.student}</p>
                    </div>
                    <Badge variant={item.priority === 'high' ? 'destructive' : item.priority === 'medium' ? 'default' : 'secondary'}>
                      {item.priority === 'high' ? 'Khẩn cấp' : item.priority === 'medium' ? 'Bình thường' : 'Thấp'}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );

  const renderAdminDashboard = () => (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dashboard Quản trị</h1>
            <p className="text-muted-foreground">Tổng quan hệ thống quản lý đồ án</p>
          </div>
          <Button>
            <FileText className="size-4 mr-2" />
            Xuất báo cáo
          </Button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div variants={itemVariants} className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tổng sinh viên</CardTitle>
            <Users className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground">
              +12% so với học kỳ trước
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Đề tài đang hoạt động</CardTitle>
            <BookOpen className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">435</div>
            <p className="text-xs text-muted-foreground">
              67 đề tài chờ duyệt
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Giảng viên tham gia</CardTitle>
            <Users className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89</div>
            <p className="text-xs text-muted-foreground">
              Trung bình 14 SV/GV
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tỷ lệ hoàn thành</CardTitle>
            <TrendingUp className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <p className="text-xs text-muted-foreground">
              Học kỳ này
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Phân bố đề tài theo lĩnh vực</CardTitle>
              <CardDescription>Thống kê các chủ đề được quan tâm</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={topicStats}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {topicStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Hoạt động hệ thống</CardTitle>
              <CardDescription>Thống kê theo thời gian thực</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { action: 'Sinh viên đăng ký đề tài mới', time: '2 phút trước', type: 'info' },
                  { action: 'GV Nguyễn Văn A duyệt đề tài', time: '5 phút trước', type: 'success' },
                  { action: 'Hệ thống gửi thông báo nhắc nhở', time: '10 phút trước', type: 'warning' },
                  { action: 'Doanh nghiệp ABC đăng đề tài', time: '15 phút trước', type: 'info' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3 p-3 border rounded-lg">
                    <div className={`size-2 rounded-full ${
                      item.type === 'success' ? 'bg-green-500' : 
                      item.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                    }`} />
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.action}</p>
                      <p className="text-xs text-muted-foreground">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );

  const renderCompanyDashboard = () => (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants}>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dashboard Doanh nghiệp</h1>
            <p className="text-muted-foreground">Kết nối với sinh viên và theo dõi dự án</p>
          </div>
          <Button>
            <FileText className="size-4 mr-2" />
            Đăng đề tài mới
          </Button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div variants={itemVariants} className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Đề tài đã đăng</CardTitle>
            <FileText className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15</div>
            <p className="text-xs text-muted-foreground">
              8 đã có sinh viên đăng ký
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sinh viên tham gia</CardTitle>
            <Users className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">
              12 nhóm đang thực hiện
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Dự án hoàn thành</CardTitle>
            <CheckCircle className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7</div>
            <p className="text-xs text-muted-foreground">
              Tỷ lệ thành công 87%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Đánh giá trung bình</CardTitle>
            <Award className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.6</div>
            <p className="text-xs text-muted-foreground">
              Từ sinh viên tham gia
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Company specific content */}
      <div className="grid gap-4 md:grid-cols-2">
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Đề tài được quan tâm nhất</CardTitle>
              <CardDescription>Top 5 đề tài có nhiều đăng ký</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { title: 'Hệ thống quản lý nhân sự', applications: 15, status: 'active' },
                  { title: 'Ứng dụng mobile banking', applications: 12, status: 'active' },
                  { title: 'Chatbot chăm sóc khách hàng', applications: 10, status: 'full' },
                  { title: 'Dashboard analytics', applications: 8, status: 'active' },
                  { title: 'Hệ thống CRM', applications: 6, status: 'pending' },
                ].map((topic, i) => (
                  <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{topic.title}</p>
                      <p className="text-sm text-muted-foreground">{topic.applications} lượt đăng ký</p>
                    </div>
                    <Badge variant={
                      topic.status === 'active' ? 'default' : 
                      topic.status === 'full' ? 'secondary' : 'outline'
                    }>
                      {topic.status === 'active' ? 'Đang mở' : 
                       topic.status === 'full' ? 'Đã đủ' : 'Chờ duyệt'}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Tiến độ dự án</CardTitle>
              <CardDescription>Tổng quan các dự án đang thực hiện</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={[
                  { phase: 'Khởi động', count: 4 },
                  { phase: 'Phát triển', count: 6 },
                  { phase: 'Testing', count: 3 },
                  { phase: 'Hoàn thiện', count: 2 },
                  { phase: 'Nghiệm thu', count: 1 },
                ]}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="phase" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );

  const dashboardContent = (() => {
    switch (role) {
      case 'student':
        return renderStudentDashboard();
      case 'teacher':
        return renderTeacherDashboard();
      case 'admin':
        return renderAdminDashboard();
      case 'company':
        return renderCompanyDashboard();
      default:
        return renderStudentDashboard();
    }
  })();

  return (
    <>
      {dashboardContent}
      
      {/* Meeting Schedule Dialog for Students */}
      {role === 'student' && (
        <Dialog open={isMeetingDialogOpen} onOpenChange={setIsMeetingDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Quản lý lịch họp</DialogTitle>
              <DialogDescription>
                Xem và tham gia các cuộc họp nhóm
              </DialogDescription>
            </DialogHeader>
            <MeetingSchedule userRole="student" isGroupLeader={false} />
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
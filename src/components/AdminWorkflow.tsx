import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  FileText, 
  Building, 
  GraduationCap,
  TrendingUp,
  Calendar,
  Download,
  Eye,
  Check,
  X,
  Edit,
  Plus,
  Search,
  Filter,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
  PieChart,
  Settings,
  Trash2,
  Save,
  UserCheck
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Switch } from './ui/switch';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart as RechartsPie, Cell } from 'recharts';
import { toast } from "sonner@2.0.3";

interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'company';
  status: 'active' | 'inactive' | 'pending';
  createdAt: string;
  lastLogin?: string;
  department?: string;
  company?: string;
  phone?: string;
  studentId?: string;
}

interface Topic {
  id: string;
  title: string;
  description: string;
  supervisor: string;
  supervisorId: string;
  company?: string;
  companyId?: string;
  maxStudents: number;
  currentStudents: number;
  requirements: string;
  skills: string[];
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
  type: 'academic' | 'company';
  rejectionReason?: string;
}

interface SystemSetting {
  id: string;
  key: string;
  label: string;
  value: string;
  type: 'text' | 'number' | 'boolean' | 'select' | 'date';
  options?: string[];
  description: string;
}

interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  details: string;
  timestamp: string;
  type: 'info' | 'warning' | 'error' | 'success';
}

interface SystemReport {
  id: string;
  title: string;
  type: 'monthly' | 'semester' | 'yearly' | 'custom';
  dateRange: {
    start: string;
    end: string;
  };
  createdBy: string;
  createdAt: string;
  status: 'generating' | 'completed' | 'failed';
}

// Mock data với nhiều user có status pending để test duyệt
const mockUsers: User[] = [
  {
    id: '1',
    name: 'TS. Nguyễn Văn An',
    email: 'nguyenvanan@university.edu.vn',
    role: 'teacher',
    status: 'active',
    createdAt: '2024-01-01',
    lastLogin: '2024-01-15',
    department: 'Khoa CNTT',
    phone: '0901234567'
  },
  {
    id: '2',
    name: 'Nguyễn Văn A',
    email: 'nguyenvana@student.edu.vn',
    role: 'student',
    status: 'active',
    createdAt: '2024-01-02',
    lastLogin: '2024-01-14',
    studentId: '20210001',
    phone: '0987654321'
  },
  {
    id: '3',
    name: 'Công ty ABC Tech',
    email: 'contact@abctech.com',
    role: 'company',
    status: 'pending',
    createdAt: '2024-01-10',
    company: 'ABC Tech Solutions',
    phone: '0281234567'
  },
  {
    id: '4',
    name: 'ThS. Lê Thị Bình',
    email: 'lethib@university.edu.vn',
    role: 'teacher',
    status: 'pending',
    createdAt: '2024-01-12',
    department: 'Khoa CNTT',
    phone: '0903456789'
  },
  {
    id: '5',
    name: 'PGS. Trần Văn Cường',
    email: 'tranvc@university.edu.vn',
    role: 'teacher',
    status: 'pending',
    createdAt: '2024-01-13',
    department: 'Khoa CNTT',
    phone: '0904567890'
  }
];

const mockTopics: Topic[] = [
  {
    id: '1',
    title: 'Hệ thống quản lý khách sạn thông minh',
    description: 'Xây dựng hệ thống quản lý khách sạn với công nghệ IoT và AI...',
    supervisor: 'TS. Nguyễn Văn An',
    supervisorId: '1',
    company: 'Smart Hotel Solutions',
    companyId: '3',
    maxStudents: 3,
    currentStudents: 1,
    requirements: 'Sinh viên năm 4, có kiến thức về IoT, AI',
    skills: ['IoT', 'AI', 'React', 'Node.js'],
    submittedAt: '2024-01-15',
    status: 'pending',
    type: 'company'
  },
  {
    id: '2',
    title: 'Ứng dụng học tập với AR/VR',
    description: 'Phát triển ứng dụng học tập sử dụng công nghệ thực tế ảo...',
    supervisor: 'PGS. Trần Thị Bình',
    supervisorId: '4',
    maxStudents: 2,
    currentStudents: 0,
    requirements: 'Sinh viên năm 4, có kinh nghiệm Unity, C#',
    skills: ['Unity', 'C#', 'AR/VR', '3D Modeling'],
    submittedAt: '2024-01-14',
    status: 'pending',
    type: 'academic'
  },
  {
    id: '3',
    title: 'Blockchain cho supply chain',
    description: 'Ứng dụng blockchain trong quản lý chuỗi cung ứng...',
    supervisor: 'ThS. Lê Văn Cường',
    supervisorId: '5',
    company: 'Tech Innovation Corp',
    companyId: '3',
    maxStudents: 4,
    currentStudents: 2,
    requirements: 'Hiểu biết về blockchain, smart contracts',
    skills: ['Blockchain', 'Solidity', 'Web3.js', 'Ethereum'],
    submittedAt: '2024-01-13',
    status: 'approved',
    type: 'company'
  }
];

const mockSettings: SystemSetting[] = [
  {
    id: '1',
    key: 'max_students_per_topic',
    label: 'Số sinh viên tối đa mỗi đề tài',
    value: '5',
    type: 'number',
    description: 'Giới hạn số lượng sinh viên có thể đăng ký một đề tài'
  },
  {
    id: '2',
    key: 'registration_deadline',
    label: 'Hạn đăng ký đề tài',
    value: '2024-02-28',
    type: 'date',
    description: 'Ngày cuối cùng sinh viên có thể đăng ký đề tài'
  },
  {
    id: '3',
    key: 'auto_approval',
    label: 'Tự động duyệt đề tài',
    value: 'false',
    type: 'boolean',
    description: 'Tự động duyệt đề tài từ giảng viên có kinh nghiệm'
  },
  {
    id: '4',
    key: 'notification_frequency',
    label: 'Tần suất thông báo',
    value: 'weekly',
    type: 'select',
    options: ['daily', 'weekly', 'monthly'],
    description: 'Tần suất gửi thông báo nhắc nhở'
  },
  {
    id: '5',
    key: 'require_teacher_approval',
    label: 'Yêu cầu duyệt tài khoản giảng viên',
    value: 'true',
    type: 'boolean',
    description: 'Tài khoản giảng viên mới cần được duyệt trước khi sử dụng'
  }
];

const mockActivityLogs: ActivityLog[] = [
  {
    id: '1',
    userId: '1',
    userName: 'TS. Nguyễn Văn An',
    action: 'Tạo đề tài mới',
    details: 'Đề tài: "Hệ thống quản lý thư viện số"',
    timestamp: '2024-01-15T10:30:00Z',
    type: 'info'
  },
  {
    id: '2',
    userId: '2',
    userName: 'Nguyễn Văn A',
    action: 'Đăng ký đề tài',
    details: 'Đăng ký đề tài "Hệ thống quản lý thư viện số"',
    timestamp: '2024-01-15T09:15:00Z',
    type: 'success'
  },
  {
    id: '3',
    userId: 'system',
    userName: 'Hệ thống',
    action: 'Cảnh báo hệ thống',
    details: 'Dung lượng lưu trữ sắp đạt giới hạn (85%)',
    timestamp: '2024-01-15T08:00:00Z',
    type: 'warning'
  }
];

const statisticsData = [
  { name: 'Tháng 1', students: 120, topics: 45, completed: 15 },
  { name: 'Tháng 2', students: 150, topics: 52, completed: 28 },
  { name: 'Tháng 3', students: 180, topics: 48, completed: 35 },
  { name: 'Tháng 4', students: 165, topics: 50, completed: 42 },
  { name: 'Tháng 5', students: 190, topics: 55, completed: 48 },
  { name: 'Tháng 6', students: 175, topics: 49, completed: 52 }
];

const topicDistribution = [
  { name: 'Web Development', value: 35, color: '#8884d8' },
  { name: 'Mobile App', value: 25, color: '#82ca9d' },
  { name: 'AI/ML', value: 20, color: '#ffc658' },
  { name: 'Data Science', value: 15, color: '#ff7300' },
  { name: 'IoT', value: 5, color: '#00ff88' }
];

export function AdminWorkflow() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [topics, setTopics] = useState<Topic[]>(mockTopics);
  const [settings, setSettings] = useState<SystemSetting[]>(mockSettings);
  const [activityLogs] = useState<ActivityLog[]>(mockActivityLogs);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>('all');
  const [isUserDialogOpen, setIsUserDialogOpen] = useState(false);
  const [isEditUserDialogOpen, setIsEditUserDialogOpen] = useState(false);
  const [isUserDetailDialogOpen, setIsUserDetailDialogOpen] = useState(false);
  const [isTopicDetailDialogOpen, setIsTopicDetailDialogOpen] = useState(false);
  const [isReportDialogOpen, setIsReportDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'student' as User['role'],
    department: '',
    company: '',
    phone: '',
    studentId: ''
  });

  const [newReport, setNewReport] = useState({
    title: '',
    type: 'monthly' as SystemReport['type'],
    startDate: '',
    endDate: ''
  });

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = selectedRole === 'all' || user.role === selectedRole;
    return matchesSearch && matchesRole;
  });

  const pendingTeachers = users.filter(user => user.role === 'teacher' && user.status === 'pending');

  const handleApproveUser = (userId: string) => {
    setUsers(prev => prev.map(user => 
      user.id === userId ? { ...user, status: 'active' as const } : user
    ));
    toast.success("Đã duyệt người dùng");
  };

  const handleRejectUser = (userId: string) => {
    setUsers(prev => prev.filter(user => user.id !== userId));
    toast.success("Đã từ chối người dùng");
  };

  const handleDeleteUser = (userId: string) => {
    setUsers(prev => prev.filter(user => user.id !== userId));
    toast.success("Đã xóa người dùng");
  };

  const handleCreateUser = () => {
    if (!newUser.name || !newUser.email) {
      toast.error("Vui lòng điền đầy đủ thông tin");
      return;
    }

    const user: User = {
      id: Date.now().toString(),
      ...newUser,
      status: newUser.role === 'teacher' ? 'pending' : 'active', // Giảng viên cần duyệt
      createdAt: new Date().toISOString().split('T')[0]
    };

    setUsers(prev => [...prev, user]);
    setNewUser({ name: '', email: '', role: 'student', department: '', company: '', phone: '', studentId: '' });
    setIsUserDialogOpen(false);
    
    if (newUser.role === 'teacher') {
      toast.info("Tài khoản giảng viên đã được tạo và chờ duyệt");
    } else {
      toast.success("Đã tạo người dùng mới");
    }
  };

  const handleEditUser = () => {
    if (!selectedUser || !newUser.name || !newUser.email) {
      toast.error("Vui lòng điền đầy đủ thông tin");
      return;
    }

    setUsers(prev => prev.map(user => 
      user.id === selectedUser.id ? { ...user, ...newUser } : user
    ));
    setIsEditUserDialogOpen(false);
    setSelectedUser(null);
    toast.success("Đã cập nhật thông tin người dùng");
  };

  const handleViewUser = (user: User) => {
    setSelectedUser(user);
    setIsUserDetailDialogOpen(true);
  };

  const handleEditUserClick = (user: User) => {
    setSelectedUser(user);
    setNewUser({
      name: user.name,
      email: user.email,
      role: user.role,
      department: user.department || '',
      company: user.company || '',
      phone: user.phone || '',
      studentId: user.studentId || ''
    });
    setIsEditUserDialogOpen(true);
  };

  const handleViewTopicDetail = (topic: Topic) => {
    setSelectedTopic(topic);
    setIsTopicDetailDialogOpen(true);
  };

  const handleApproveTopic = (topicId: string) => {
    setTopics(prev => prev.map(topic => 
      topic.id === topicId ? { ...topic, status: 'approved' as const } : topic
    ));
    toast.success("Đã duyệt đề tài");
  };

  const handleRejectTopic = (topicId: string, reason: string = '') => {
    setTopics(prev => prev.map(topic => 
      topic.id === topicId ? { ...topic, status: 'rejected' as const, rejectionReason: reason } : topic
    ));
    toast.success("Đã từ chối đề tài");
  };

  const handleUpdateSetting = (settingId: string, value: string) => {
    setSettings(prev => prev.map(setting => 
      setting.id === settingId ? { ...setting, value } : setting
    ));
    toast.success("Đã cập nhật cài đặt");
  };

  const handleCreateReport = () => {
    if (!newReport.title || !newReport.startDate || !newReport.endDate) {
      toast.error("Vui lòng điền đầy đủ thông tin báo cáo");
      return;
    }

    // Simulate report generation
    toast.success("Đã tạo báo cáo. Hệ thống sẽ xử lý và gửi kết quả qua email.");
    setNewReport({ title: '', type: 'monthly', startDate: '', endDate: '' });
    setIsReportDialogOpen(false);
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'student': return 'text-blue-600 bg-blue-100';
      case 'teacher': return 'text-green-600 bg-green-100';
      case 'company': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getRoleText = (role: string) => {
    switch (role) {
      case 'student': return 'Sinh viên';
      case 'teacher': return 'Giảng viên';
      case 'company': return 'Doanh nghiệp';
      default: return 'Không xác định';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'inactive': return 'text-gray-600 bg-gray-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Hoạt động';
      case 'inactive': return 'Không hoạt động';
      case 'pending': return 'Chờ duyệt';
      default: return 'Không xác định';
    }
  };

  const getActivityTypeColor = (type: string) => {
    switch (type) {
      case 'success': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      case 'error': return 'text-red-600';
      case 'info': return 'text-blue-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Quản trị hệ thống</h1>
        <p className="text-muted-foreground">Quản lý người dùng, đề tài, cài đặt và thống kê hệ thống</p>
      </div>

      {/* Thông báo giảng viên chờ duyệt */}
      {pendingTeachers.length > 0 && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="size-5 text-yellow-600" />
              <div>
                <h3 className="font-medium text-yellow-800">
                  Có {pendingTeachers.length} giảng viên chờ duyệt
                </h3>
                <p className="text-sm text-yellow-700">
                  Vui lòng kiểm tra và duyệt tài khoản giảng viên mới đăng ký
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="users" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="users">Người dùng</TabsTrigger>
          <TabsTrigger value="topics">Đề tài</TabsTrigger>
          <TabsTrigger value="statistics">Thống kê</TabsTrigger>
          <TabsTrigger value="settings">Cài đặt</TabsTrigger>
          <TabsTrigger value="logs">Nhật ký</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Quản lý người dùng</h2>
            <Dialog open={isUserDialogOpen} onOpenChange={setIsUserDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="size-4 mr-2" />
                  Tạo người dùng
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Tạo người dùng mới</DialogTitle>
                  <DialogDescription>
                    Thêm người dùng mới vào hệ thống
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Họ và tên</Label>
                    <Input
                      id="name"
                      value={newUser.name}
                      onChange={(e) => setNewUser(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Nhập họ và tên..."
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={newUser.email}
                      onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="example@email.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Số điện thoại</Label>
                    <Input
                      id="phone"
                      value={newUser.phone}
                      onChange={(e) => setNewUser(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="0901234567"
                    />
                  </div>
                  <div>
                    <Label htmlFor="role">Vai trò</Label>
                    <Select value={newUser.role} onValueChange={(value: User['role']) => 
                      setNewUser(prev => ({ ...prev, role: value }))
                    }>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="student">Sinh viên</SelectItem>
                        <SelectItem value="teacher">Giảng viên</SelectItem>
                        <SelectItem value="company">Doanh nghiệp</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {newUser.role === 'student' && (
                    <div>
                      <Label htmlFor="studentId">Mã sinh viên</Label>
                      <Input
                        id="studentId"
                        value={newUser.studentId}
                        onChange={(e) => setNewUser(prev => ({ ...prev, studentId: e.target.value }))}
                        placeholder="20210001"
                      />
                    </div>
                  )}
                  {newUser.role === 'teacher' && (
                    <div>
                      <Label htmlFor="department">Khoa/Phòng ban</Label>
                      <Input
                        id="department"
                        value={newUser.department}
                        onChange={(e) => setNewUser(prev => ({ ...prev, department: e.target.value }))}
                        placeholder="Khoa CNTT"
                      />
                    </div>
                  )}
                  {newUser.role === 'company' && (
                    <div>
                      <Label htmlFor="company">Tên công ty</Label>
                      <Input
                        id="company"
                        value={newUser.company}
                        onChange={(e) => setNewUser(prev => ({ ...prev, company: e.target.value }))}
                        placeholder="ABC Tech Solutions"
                      />
                    </div>
                  )}
                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setIsUserDialogOpen(false)}>
                      Hủy
                    </Button>
                    <Button onClick={handleCreateUser}>
                      Tạo
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm người dùng..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={selectedRole} onValueChange={setSelectedRole}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Vai trò" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả vai trò</SelectItem>
                <SelectItem value="student">Sinh viên</SelectItem>
                <SelectItem value="teacher">Giảng viên</SelectItem>
                <SelectItem value="company">Doanh nghiệp</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Người dùng</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Vai trò</TableHead>
                  <TableHead>Trạng thái</TableHead>
                  <TableHead>Ngày tạo</TableHead>
                  <TableHead>Lần đăng nhập cuối</TableHead>
                  <TableHead className="text-right">Thao tác</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <Avatar className="size-8">
                          <AvatarFallback className="text-xs">
                            {user.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{user.name}</div>
                          {user.department && (
                            <div className="text-sm text-muted-foreground">{user.department}</div>
                          )}
                          {user.company && (
                            <div className="text-sm text-muted-foreground">{user.company}</div>
                          )}
                          {user.studentId && (
                            <div className="text-sm text-muted-foreground">MSSV: {user.studentId}</div>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <Badge className={getRoleColor(user.role)}>
                        {getRoleText(user.role)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(user.status)}>
                        {getStatusText(user.status)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {new Date(user.createdAt).toLocaleDateString('vi-VN')}
                    </TableCell>
                    <TableCell>
                      {user.lastLogin ? new Date(user.lastLogin).toLocaleDateString('vi-VN') : 'Chưa đăng nhập'}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end space-x-2">
                        {user.status === 'pending' && (
                          <>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleApproveUser(user.id)}
                            >
                              <Check className="size-3 mr-1" />
                              Duyệt
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleRejectUser(user.id)}
                            >
                              <X className="size-3 mr-1" />
                              Từ chối
                            </Button>
                          </>
                        )}
                        <Button size="sm" variant="outline" onClick={() => handleViewUser(user)}>
                          <Eye className="size-3 mr-1" />
                          Xem
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handleEditUserClick(user)}>
                          <Edit className="size-3 mr-1" />
                          Sửa
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => handleDeleteUser(user.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="size-3 mr-1" />
                          Xóa
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="topics" className="space-y-4">
          <h2 className="text-xl font-semibold">Duyệt đề tài</h2>
          
          <div className="space-y-4">
            {topics.map((topic) => (
              <Card key={topic.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2 flex-1">
                      <h4 className="font-medium">{topic.title}</h4>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <GraduationCap className="size-4 mr-2" />
                          {topic.supervisor}
                        </div>
                        {topic.company && (
                          <div className="flex items-center">
                            <Building className="size-4 mr-2" />
                            {topic.company}
                          </div>
                        )}
                        <div className="flex items-center">
                          <Calendar className="size-4 mr-2" />
                          Nộp ngày {new Date(topic.submittedAt).toLocaleDateString('vi-VN')}
                        </div>
                        <div className="flex items-center">
                          <Users className="size-4 mr-2" />
                          {topic.currentStudents}/{topic.maxStudents} sinh viên
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Badge className={
                        topic.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                        topic.status === 'approved' ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'
                      }>
                        {topic.status === 'pending' ? 'Chờ duyệt' : 
                         topic.status === 'approved' ? 'Đã duyệt' : 'Đã từ chối'}
                      </Badge>
                      <Button size="sm" variant="outline" onClick={() => handleViewTopicDetail(topic)}>
                        <Eye className="size-3 mr-1" />
                        Xem chi tiết
                      </Button>
                      {topic.status === 'pending' && (
                        <>
                          <Button size="sm" variant="outline" onClick={() => handleApproveTopic(topic.id)}>
                            <Check className="size-3 mr-1" />
                            Duyệt
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            onClick={() => handleRejectTopic(topic.id, 'Không đáp ứng yêu cầu')}
                          >
                            <X className="size-3 mr-1" />
                            Từ chối
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="statistics" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Thống kê hệ thống</h2>
            <Dialog open={isReportDialogOpen} onOpenChange={setIsReportDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Download className="size-4 mr-2" />
                  Tạo báo cáo
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Tạo báo cáo thống kê</DialogTitle>
                  <DialogDescription>
                    Tạo báo cáo tùy chỉnh cho hệ thống
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="reportTitle">Tiêu đề báo cáo</Label>
                    <Input
                      id="reportTitle"
                      value={newReport.title}
                      onChange={(e) => setNewReport(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="Nhập tiêu đề báo cáo..."
                    />
                  </div>
                  <div>
                    <Label htmlFor="reportType">Loại báo cáo</Label>
                    <Select value={newReport.type} onValueChange={(value: SystemReport['type']) => 
                      setNewReport(prev => ({ ...prev, type: value }))
                    }>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monthly">Báo cáo tháng</SelectItem>
                        <SelectItem value="semester">Báo cáo học kỳ</SelectItem>
                        <SelectItem value="yearly">Báo cáo năm</SelectItem>
                        <SelectItem value="custom">Báo cáo tùy chỉnh</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="startDate">Từ ngày</Label>
                      <Input
                        id="startDate"
                        type="date"
                        value={newReport.startDate}
                        onChange={(e) => setNewReport(prev => ({ ...prev, startDate: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="endDate">Đến ngày</Label>
                      <Input
                        id="endDate"
                        type="date"
                        value={newReport.endDate}
                        onChange={(e) => setNewReport(prev => ({ ...prev, endDate: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setIsReportDialogOpen(false)}>
                      Hủy
                    </Button>
                    <Button onClick={handleCreateReport}>
                      Tạo báo cáo
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Users className="size-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-bold">1,247</div>
                    <div className="text-sm text-muted-foreground">Tổng sinh viên</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <GraduationCap className="size-8 text-green-600" />
                  <div>
                    <div className="text-2xl font-bold">89</div>
                    <div className="text-sm text-muted-foreground">Giảng viên</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Building className="size-8 text-purple-600" />
                  <div>
                    <div className="text-2xl font-bold">25</div>
                    <div className="text-sm text-muted-foreground">Doanh nghiệp</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <FileText className="size-8 text-orange-600" />
                  <div>
                    <div className="text-2xl font-bold">435</div>
                    <div className="text-sm text-muted-foreground">Đề tài hoạt động</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Thống kê theo thời gian</CardTitle>
                <CardDescription>Số lượng sinh viên, đề tài và hoàn thành theo tháng</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={statisticsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="students" stroke="#8884d8" name="Sinh viên" />
                    <Line type="monotone" dataKey="topics" stroke="#82ca9d" name="Đề tài" />
                    <Line type="monotone" dataKey="completed" stroke="#ffc658" name="Hoàn thành" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Phân bố đề tài theo lĩnh vực</CardTitle>
                <CardDescription>Tỷ lệ các lĩnh vực được quan tâm</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPie>
                    <RechartsPie
                      data={topicDistribution}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {topicDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </RechartsPie>
                    <Tooltip />
                  </RechartsPie>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Hiệu suất hệ thống</CardTitle>
              <CardDescription>Các chỉ số quan trọng</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Tỷ lệ hoàn thành đúng hạn</span>
                    <span className="text-sm font-medium">92%</span>
                  </div>
                  <Progress value={92} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Mức độ hài lòng</span>
                    <span className="text-sm font-medium">8.5/10</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Tỷ lệ sử dụng hệ thống</span>
                    <span className="text-sm font-medium">78%</span>
                  </div>
                  <Progress value={78} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <h2 className="text-xl font-semibold">Cài đặt hệ thống</h2>
          
          <div className="grid gap-4">
            {settings.map((setting) => (
              <Card key={setting.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <h4 className="font-medium">{setting.label}</h4>
                      <p className="text-sm text-muted-foreground">{setting.description}</p>
                    </div>
                    <div className="w-48">
                      {setting.type === 'boolean' ? (
                        <Switch
                          checked={setting.value === 'true'}
                          onCheckedChange={(checked) => 
                            handleUpdateSetting(setting.id, checked.toString())
                          }
                        />
                      ) : setting.type === 'select' ? (
                        <Select 
                          value={setting.value} 
                          onValueChange={(value) => handleUpdateSetting(setting.id, value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {setting.options?.map((option) => (
                              <SelectItem key={option} value={option}>
                                {option === 'daily' ? 'Hàng ngày' :
                                 option === 'weekly' ? 'Hàng tuần' :
                                 option === 'monthly' ? 'Hàng tháng' : option}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : (
                        <Input
                          type={setting.type === 'number' ? 'number' : setting.type === 'date' ? 'date' : 'text'}
                          value={setting.value}
                          onChange={(e) => handleUpdateSetting(setting.id, e.target.value)}
                        />
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="logs" className="space-y-4">
          <h2 className="text-xl font-semibold">Nhật ký hoạt động</h2>
          
          <div className="space-y-3">
            {activityLogs.map((log) => (
              <Card key={log.id}>
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className={`mt-1 ${getActivityTypeColor(log.type)}`}>
                      {log.type === 'success' && <CheckCircle className="size-4" />}
                      {log.type === 'warning' && <AlertTriangle className="size-4" />}
                      {log.type === 'error' && <X className="size-4" />}
                      {log.type === 'info' && <Clock className="size-4" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{log.action}</h4>
                        <span className="text-sm text-muted-foreground">
                          {new Date(log.timestamp).toLocaleString('vi-VN')}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{log.details}</p>
                      <p className="text-xs text-muted-foreground mt-1">Bởi: {log.userName}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Dialog xem chi tiết người dùng */}
      <Dialog open={isUserDetailDialogOpen} onOpenChange={setIsUserDetailDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Thông tin chi tiết người dùng</DialogTitle>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <Avatar className="size-16">
                  <AvatarFallback>
                    {selectedUser.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-medium">{selectedUser.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedUser.email}</p>
                  <Badge className={getRoleColor(selectedUser.role)}>
                    {getRoleText(selectedUser.role)}
                  </Badge>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Trạng thái</Label>
                  <p className="text-sm">{getStatusText(selectedUser.status)}</p>
                </div>
                <div>
                  <Label>Ngày tạo</Label>
                  <p className="text-sm">{new Date(selectedUser.createdAt).toLocaleDateString('vi-VN')}</p>
                </div>
                {selectedUser.phone && (
                  <div>
                    <Label>Số điện thoại</Label>
                    <p className="text-sm">{selectedUser.phone}</p>
                  </div>
                )}
                {selectedUser.studentId && (
                  <div>
                    <Label>Mã sinh viên</Label>
                    <p className="text-sm">{selectedUser.studentId}</p>
                  </div>
                )}
                {selectedUser.department && (
                  <div>
                    <Label>Khoa/Phòng ban</Label>
                    <p className="text-sm">{selectedUser.department}</p>
                  </div>
                )}
                {selectedUser.company && (
                  <div>
                    <Label>Công ty</Label>
                    <p className="text-sm">{selectedUser.company}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Dialog sửa người dùng */}
      <Dialog open={isEditUserDialogOpen} onOpenChange={setIsEditUserDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Chỉnh sửa thông tin người dùng</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="editName">Họ và tên</Label>
              <Input
                id="editName"
                value={newUser.name}
                onChange={(e) => setNewUser(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="editEmail">Email</Label>
              <Input
                id="editEmail"
                type="email"
                value={newUser.email}
                onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="editPhone">Số điện thoại</Label>
              <Input
                id="editPhone"
                value={newUser.phone}
                onChange={(e) => setNewUser(prev => ({ ...prev, phone: e.target.value }))}
              />
            </div>
            {newUser.role === 'student' && (
              <div>
                <Label htmlFor="editStudentId">Mã sinh viên</Label>
                <Input
                  id="editStudentId"
                  value={newUser.studentId}
                  onChange={(e) => setNewUser(prev => ({ ...prev, studentId: e.target.value }))}
                />
              </div>
            )}
            {newUser.role === 'teacher' && (
              <div>
                <Label htmlFor="editDepartment">Khoa/Phòng ban</Label>
                <Input
                  id="editDepartment"
                  value={newUser.department}
                  onChange={(e) => setNewUser(prev => ({ ...prev, department: e.target.value }))}
                />
              </div>
            )}
            {newUser.role === 'company' && (
              <div>
                <Label htmlFor="editCompany">Tên công ty</Label>
                <Input
                  id="editCompany"
                  value={newUser.company}
                  onChange={(e) => setNewUser(prev => ({ ...prev, company: e.target.value }))}
                />
              </div>
            )}
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsEditUserDialogOpen(false)}>
                Hủy
              </Button>
              <Button onClick={handleEditUser}>
                <Save className="size-4 mr-2" />
                Lưu
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog xem chi tiết đề tài */}
      <Dialog open={isTopicDetailDialogOpen} onOpenChange={setIsTopicDetailDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Chi tiết đề tài</DialogTitle>
          </DialogHeader>
          {selectedTopic && (
            <div className="space-y-4">
              <div>
                <h3 className="font-medium text-lg">{selectedTopic.title}</h3>
                <Badge className={
                  selectedTopic.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                  selectedTopic.status === 'approved' ? 'bg-green-100 text-green-800' :
                  'bg-red-100 text-red-800'
                }>
                  {selectedTopic.status === 'pending' ? 'Chờ duyệt' : 
                   selectedTopic.status === 'approved' ? 'Đã duyệt' : 'Đã từ chối'}
                </Badge>
              </div>
              
              <div>
                <Label>Mô tả</Label>
                <p className="text-sm mt-1">{selectedTopic.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Giảng viên hướng dẫn</Label>
                  <p className="text-sm">{selectedTopic.supervisor}</p>
                </div>
                <div>
                  <Label>Loại đề tài</Label>
                  <p className="text-sm">{selectedTopic.type === 'academic' ? 'Học thuật' : 'Doanh nghiệp'}</p>
                </div>
                {selectedTopic.company && (
                  <div>
                    <Label>Công ty</Label>
                    <p className="text-sm">{selectedTopic.company}</p>
                  </div>
                )}
                <div>
                  <Label>Số lượng sinh viên</Label>
                  <p className="text-sm">{selectedTopic.currentStudents}/{selectedTopic.maxStudents}</p>
                </div>
              </div>

              <div>
                <Label>Yêu cầu</Label>
                <p className="text-sm mt-1">{selectedTopic.requirements}</p>
              </div>

              <div>
                <Label>Kỹ năng cần thiết</Label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {selectedTopic.skills.map((skill, index) => (
                    <Badge key={index} variant="outline">{skill}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <Label>Ngày nộp</Label>
                <p className="text-sm">{new Date(selectedTopic.submittedAt).toLocaleDateString('vi-VN')}</p>
              </div>

              {selectedTopic.rejectionReason && (
                <div>
                  <Label>Lý do từ chối</Label>
                  <p className="text-sm text-red-600 mt-1">{selectedTopic.rejectionReason}</p>
                </div>
              )}

              {selectedTopic.status === 'pending' && (
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => handleRejectTopic(selectedTopic.id, 'Không đáp ứng yêu cầu')}>
                    <X className="size-4 mr-2" />
                    Từ chối
                  </Button>
                  <Button onClick={() => handleApproveTopic(selectedTopic.id)}>
                    <Check className="size-4 mr-2" />
                    Duyệt đề tài
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
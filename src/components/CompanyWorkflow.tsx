import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building,
  Users, 
  FileText, 
  Plus,
  Eye,
  Edit,
  Star,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  MessageSquare,
  Award,
  Briefcase,
  Target,
  DollarSign,
  MapPin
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
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { toast } from "sonner@2.0.3";

interface CompanyTopic {
  id: string;
  title: string;
  description: string;
  requirements: string[];
  technologies: string[];
  maxStudents: number;
  currentStudents: number;
  status: 'draft' | 'pending' | 'approved' | 'rejected';
  priority: 'low' | 'medium' | 'high';
  budget?: number;
  duration: number; // weeks
  location: 'onsite' | 'remote' | 'hybrid';
  createdAt: string;
  deadline?: string;
  applications: Application[];
}

interface Application {
  id: string;
  studentName: string;
  studentId: string;
  email: string;
  gpa: number;
  skills: string[];
  coverLetter: string;
  appliedAt: string;
  status: 'pending' | 'accepted' | 'rejected';
  resume?: string;
}

interface Project {
  id: string;
  topicId: string;
  title: string;
  studentGroup: {
    leader: string;
    members: string[];
  };
  supervisor: string;
  progress: number;
  status: 'planning' | 'development' | 'testing' | 'completed' | 'cancelled';
  startDate: string;
  endDate: string;
  milestones: Milestone[];
  rating?: number;
  feedback?: string;
}

interface Milestone {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: 'pending' | 'completed' | 'overdue';
  completion: number;
}

const mockTopics: CompanyTopic[] = [
  {
    id: '1',
    title: 'Hệ thống quản lý nhân sự thông minh',
    description: 'Phát triển hệ thống HR với AI để tự động hóa quy trình tuyển dụng, đánh giá hiệu suất và quản lý nhân viên.',
    requirements: ['React/Angular', 'Node.js', 'Database', 'AI/ML', 'RESTful API'],
    technologies: ['React', 'Node.js', 'MongoDB', 'Python', 'TensorFlow'],
    maxStudents: 4,
    currentStudents: 2,
    status: 'approved',
    priority: 'high',
    budget: 50000000,
    duration: 16,
    location: 'hybrid',
    createdAt: '2024-01-10',
    deadline: '2024-02-15',
    applications: [
      {
        id: '1',
        studentName: 'Nguyễn Văn A',
        studentId: '20210001',
        email: 'nguyenvana@student.edu.vn',
        gpa: 3.8,
        skills: ['React', 'Node.js', 'Python'],
        coverLetter: 'Em rất quan tâm đến lĩnh vực AI và muốn áp dụng vào thực tế...',
        appliedAt: '2024-01-12',
        status: 'accepted'
      },
      {
        id: '2',
        studentName: 'Trần Thị B',
        studentId: '20210002',
        email: 'tranthib@student.edu.vn',
        gpa: 3.6,
        skills: ['Angular', 'MongoDB', 'Machine Learning'],
        coverLetter: 'Em có kinh nghiệm làm việc với hệ thống quản lý và muốn phát triển thêm...',
        appliedAt: '2024-01-13',
        status: 'pending'
      }
    ]
  },
  {
    id: '2',
    title: 'Ứng dụng mobile banking mới',
    description: 'Xây dựng ứng dụng ngân hàng di động với tính năng bảo mật cao và trải nghiệm người dùng tối ưu.',
    requirements: ['React Native', 'Security', 'UI/UX', 'API Integration'],
    technologies: ['React Native', 'Firebase', 'Blockchain', 'Biometric'],
    maxStudents: 3,
    currentStudents: 0,
    status: 'pending',
    priority: 'high',
    budget: 75000000,
    duration: 20,
    location: 'onsite',
    createdAt: '2024-01-15',
    deadline: '2024-02-20',
    applications: []
  }
];

const mockProjects: Project[] = [
  {
    id: '1',
    topicId: '1',
    title: 'Smart CRM Dashboard',
    studentGroup: {
      leader: 'Nguyễn Văn A',
      members: ['Trần Thị B', 'Lê Văn C']
    },
    supervisor: 'TS. Nguyễn Văn An',
    progress: 75,
    status: 'development',
    startDate: '2024-01-01',
    endDate: '2024-04-30',
    milestones: [
      {
        id: '1',
        title: 'Phân tích yêu cầu',
        description: 'Thu thập và phân tích yêu cầu hệ thống',
        dueDate: '2024-01-15',
        status: 'completed',
        completion: 100
      },
      {
        id: '2',
        title: 'Thiết kế hệ thống',
        description: 'Thiết kế kiến trúc và giao diện',
        dueDate: '2024-02-01',
        status: 'completed',
        completion: 100
      },
      {
        id: '3',
        title: 'Phát triển MVP',
        description: 'Xây dựng phiên bản MVP',
        dueDate: '2024-03-15',
        status: 'pending',
        completion: 60
      }
    ],
    rating: 8.5
  }
];

const performanceData = [
  { month: 'T1', projects: 2, completed: 1, satisfaction: 8.2 },
  { month: 'T2', projects: 3, completed: 2, satisfaction: 8.5 },
  { month: 'T3', projects: 4, completed: 3, satisfaction: 8.8 },
  { month: 'T4', projects: 3, completed: 2, satisfaction: 8.3 },
  { month: 'T5', projects: 5, completed: 4, satisfaction: 9.0 },
  { month: 'T6', projects: 4, completed: 3, satisfaction: 8.7 }
];

export function CompanyWorkflow() {
  const [topics, setTopics] = useState<CompanyTopic[]>(mockTopics);
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [isTopicDialogOpen, setIsTopicDialogOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<CompanyTopic | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  const [newTopic, setNewTopic] = useState({
    title: '',
    description: '',
    requirements: '',
    technologies: '',
    maxStudents: 2,
    budget: '',
    duration: 12,
    location: 'hybrid' as CompanyTopic['location'],
    priority: 'medium' as CompanyTopic['priority'],
    deadline: ''
  });

  const handleCreateTopic = () => {
    if (!newTopic.title || !newTopic.description) {
      toast.error("Vui lòng điền đầy đủ thông tin");
      return;
    }

    const topic: CompanyTopic = {
      id: Date.now().toString(),
      title: newTopic.title,
      description: newTopic.description,
      requirements: newTopic.requirements.split(',').map(r => r.trim()),
      technologies: newTopic.technologies.split(',').map(t => t.trim()),
      maxStudents: newTopic.maxStudents,
      currentStudents: 0,
      status: 'pending',
      priority: newTopic.priority,
      budget: newTopic.budget ? parseInt(newTopic.budget) : undefined,
      duration: newTopic.duration,
      location: newTopic.location,
      createdAt: new Date().toISOString().split('T')[0],
      deadline: newTopic.deadline,
      applications: []
    };

    setTopics(prev => [topic, ...prev]);
    setNewTopic({
      title: '',
      description: '',
      requirements: '',
      technologies: '',
      maxStudents: 2,
      budget: '',
      duration: 12,
      location: 'hybrid',
      priority: 'medium',
      deadline: ''
    });
    setIsTopicDialogOpen(false);
    toast.success("Đã tạo đề tài mới");
  };

  const handleApplicationAction = (topicId: string, applicationId: string, action: 'accept' | 'reject') => {
    setTopics(prev => prev.map(topic => 
      topic.id === topicId 
        ? {
            ...topic,
            applications: topic.applications.map(app => 
              app.id === applicationId 
                ? { ...app, status: action === 'accept' ? 'accepted' : 'rejected' }
                : app
            ),
            currentStudents: action === 'accept' ? topic.currentStudents + 1 : topic.currentStudents
          }
        : topic
    ));
    
    toast.success(action === 'accept' ? "Đã chấp nhận đơn ứng tuyển" : "Đã từ chối đơn ứng tuyển");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'rejected': return 'text-red-600 bg-red-100';
      case 'draft': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'approved': return 'Đã duyệt';
      case 'pending': return 'Chờ duyệt';
      case 'rejected': return 'Từ chối';
      case 'draft': return 'Nháp';
      default: return 'Không xác định';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'high': return 'Cao';
      case 'medium': return 'Trung bình';
      case 'low': return 'Thấp';
      default: return 'Không xác định';
    }
  };

  const getLocationText = (location: string) => {
    switch (location) {
      case 'onsite': return 'Tại công ty';
      case 'remote': return 'Từ xa';
      case 'hybrid': return 'Linh hoạt';
      default: return 'Không xác định';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Quản lý dự án doanh nghiệp</h1>
        <p className="text-muted-foreground">Đăng tải đề tài và theo dõi dự án hợp tác</p>
      </div>

      <Tabs defaultValue="topics" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="topics">Đề tài</TabsTrigger>
          <TabsTrigger value="applications">Ứng tuyển</TabsTrigger>
          <TabsTrigger value="projects">Dự án</TabsTrigger>
          <TabsTrigger value="analytics">Phân tích</TabsTrigger>
        </TabsList>

        <TabsContent value="topics" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Đề tài của công ty</h2>
            <Dialog open={isTopicDialogOpen} onOpenChange={setIsTopicDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="size-4 mr-2" />
                  Đăng đề tài mới
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Đăng đề tài mới</DialogTitle>
                  <DialogDescription>
                    Tạo đề tài mới để hợp tác với sinh viên
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title">Tên đề tài</Label>
                    <Input
                      id="title"
                      value={newTopic.title}
                      onChange={(e) => setNewTopic(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="Nhập tên đề tài..."
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Mô tả chi tiết</Label>
                    <Textarea
                      id="description"
                      value={newTopic.description}
                      onChange={(e) => setNewTopic(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Mô tả chi tiết về dự án, mục tiêu và kết quả mong đợi..."
                      rows={4}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="maxStudents">Số lượng sinh viên</Label>
                      <Input
                        id="maxStudents"
                        type="number"
                        min="1"
                        max="8"
                        value={newTopic.maxStudents}
                        onChange={(e) => setNewTopic(prev => ({ ...prev, maxStudents: parseInt(e.target.value) || 1 }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="duration">Thời gian (tuần)</Label>
                      <Input
                        id="duration"
                        type="number"
                        min="4"
                        max="52"
                        value={newTopic.duration}
                        onChange={(e) => setNewTopic(prev => ({ ...prev, duration: parseInt(e.target.value) || 12 }))}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="priority">Độ ưu tiên</Label>
                      <Select value={newTopic.priority} onValueChange={(value: CompanyTopic['priority']) => 
                        setNewTopic(prev => ({ ...prev, priority: value }))
                      }>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Thấp</SelectItem>
                          <SelectItem value="medium">Trung bình</SelectItem>
                          <SelectItem value="high">Cao</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="location">Hình thức làm việc</Label>
                      <Select value={newTopic.location} onValueChange={(value: CompanyTopic['location']) => 
                        setNewTopic(prev => ({ ...prev, location: value }))
                      }>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="onsite">Tại công ty</SelectItem>
                          <SelectItem value="remote">Từ xa</SelectItem>
                          <SelectItem value="hybrid">Linh hoạt</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="budget">Ngân sách dự kiến (VND)</Label>
                    <Input
                      id="budget"
                      type="number"
                      value={newTopic.budget}
                      onChange={(e) => setNewTopic(prev => ({ ...prev, budget: e.target.value }))}
                      placeholder="50000000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="requirements">Yêu cầu kỹ năng</Label>
                    <Input
                      id="requirements"
                      value={newTopic.requirements}
                      onChange={(e) => setNewTopic(prev => ({ ...prev, requirements: e.target.value }))}
                      placeholder="React, Node.js, Database, AI/ML..."
                    />
                  </div>
                  <div>
                    <Label htmlFor="technologies">Công nghệ sử dụng</Label>
                    <Input
                      id="technologies"
                      value={newTopic.technologies}
                      onChange={(e) => setNewTopic(prev => ({ ...prev, technologies: e.target.value }))}
                      placeholder="React, MongoDB, Python, TensorFlow..."
                    />
                  </div>
                  <div>
                    <Label htmlFor="deadline">Hạn ứng tuyển</Label>
                    <Input
                      id="deadline"
                      type="date"
                      value={newTopic.deadline}
                      onChange={(e) => setNewTopic(prev => ({ ...prev, deadline: e.target.value }))}
                    />
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button variant="outline" onClick={() => setIsTopicDialogOpen(false)}>
                      Hủy
                    </Button>
                    <Button onClick={handleCreateTopic}>
                      Đăng đề tài
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {topics.map((topic) => (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="group"
              >
                <Card className="h-full hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg mb-2">{topic.title}</CardTitle>
                        <div className="flex items-center space-x-2 mb-2">
                          <Badge className={getStatusColor(topic.status)}>
                            {getStatusText(topic.status)}
                          </Badge>
                          <Badge className={getPriorityColor(topic.priority)}>
                            {getPriorityText(topic.priority)}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <CardDescription className="line-clamp-3">
                      {topic.description}
                    </CardDescription>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center">
                        <Users className="size-4 mr-2 text-muted-foreground" />
                        <span>{topic.currentStudents}/{topic.maxStudents} sinh viên</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="size-4 mr-2 text-muted-foreground" />
                        <span>{topic.duration} tuần</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="size-4 mr-2 text-muted-foreground" />
                        <span>{getLocationText(topic.location)}</span>
                      </div>
                      {topic.budget && (
                        <div className="flex items-center">
                          <DollarSign className="size-4 mr-2 text-muted-foreground" />
                          <span>{formatCurrency(topic.budget)}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {topic.technologies.slice(0, 3).map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                      {topic.technologies.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{topic.technologies.length - 3}
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="text-sm text-muted-foreground">
                        {topic.applications.length} đơn ứng tuyển
                      </div>
                      <div className="flex space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setSelectedTopic(topic)}
                        >
                          <Eye className="size-3 mr-1" />
                          Xem
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="size-3 mr-1" />
                          Sửa
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="applications" className="space-y-4">
          <h2 className="text-xl font-semibold">Đơn ứng tuyển</h2>
          
          <div className="space-y-4">
            {topics.flatMap(topic => 
              topic.applications.map(application => (
                <Card key={`${topic.id}-${application.id}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-3">
                        <div>
                          <h4 className="font-medium">{application.studentName}</h4>
                          <p className="text-sm text-muted-foreground">
                            {application.studentId} • {application.email}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Ứng tuyển: <span className="font-medium">{topic.title}</span>
                          </p>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm">
                          <div className="flex items-center">
                            <Star className="size-4 mr-1 text-yellow-500" />
                            GPA: {application.gpa}
                          </div>
                          <div>
                            Ngày ứng tuyển: {new Date(application.appliedAt).toLocaleDateString('vi-VN')}
                          </div>
                        </div>
                        
                        <div>
                          <p className="text-sm font-medium mb-1">Kỹ năng:</p>
                          <div className="flex flex-wrap gap-1">
                            {application.skills.map((skill) => (
                              <Badge key={skill} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div>
                          <p className="text-sm font-medium mb-1">Thư xin việc:</p>
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {application.coverLetter}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Badge className={
                          application.status === 'accepted' ? 'text-green-600 bg-green-100' :
                          application.status === 'rejected' ? 'text-red-600 bg-red-100' :
                          'text-yellow-600 bg-yellow-100'
                        }>
                          {application.status === 'accepted' ? 'Đã chấp nhận' :
                           application.status === 'rejected' ? 'Đã từ chối' : 'Chờ xét duyệt'}
                        </Badge>
                        
                        {application.status === 'pending' && (
                          <>
                            <Button 
                              size="sm" 
                              onClick={() => handleApplicationAction(topic.id, application.id, 'accept')}
                            >
                              Chấp nhận
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => handleApplicationAction(topic.id, application.id, 'reject')}
                            >
                              Từ chối
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        <TabsContent value="projects" className="space-y-4">
          <h2 className="text-xl font-semibold">Dự án đang thực hiện</h2>
          
          <div className="space-y-4">
            {projects.map((project) => (
              <Card key={project.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold">{project.title}</h3>
                      <p className="text-muted-foreground">
                        Nhóm trưởng: {project.studentGroup.leader}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        GVHD: {project.supervisor}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={
                        project.status === 'completed' ? 'text-green-600 bg-green-100' :
                        project.status === 'development' ? 'text-blue-600 bg-blue-100' :
                        project.status === 'testing' ? 'text-yellow-600 bg-yellow-100' :
                        'text-gray-600 bg-gray-100'
                      }>
                        {project.status === 'completed' ? 'Hoàn thành' :
                         project.status === 'development' ? 'Phát triển' :
                         project.status === 'testing' ? 'Testing' : 'Lên kế hoạch'}
                      </Badge>
                      {project.rating && (
                        <div className="flex items-center">
                          <Star className="size-4 text-yellow-500 mr-1" />
                          <span className="font-medium">{project.rating}/10</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Tiến độ tổng thể</span>
                        <span className="text-sm font-medium">{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium mb-2">Các mốc quan trọng:</p>
                      <div className="space-y-2">
                        {project.milestones.map((milestone) => (
                          <div key={milestone.id} className="flex items-center justify-between p-2 border rounded">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2">
                                <div className={`size-2 rounded-full ${
                                  milestone.status === 'completed' ? 'bg-green-500' :
                                  milestone.status === 'overdue' ? 'bg-red-500' : 'bg-yellow-500'
                                }`} />
                                <span className="text-sm font-medium">{milestone.title}</span>
                              </div>
                              <div className="text-xs text-muted-foreground mt-1">
                                Hạn: {new Date(milestone.dueDate).toLocaleDateString('vi-VN')}
                              </div>
                            </div>
                            <div className="text-sm font-medium">
                              {milestone.completion}%
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-2">
                      <div className="text-sm text-muted-foreground">
                        {new Date(project.startDate).toLocaleDateString('vi-VN')} - {new Date(project.endDate).toLocaleDateString('vi-VN')}
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <MessageSquare className="size-3 mr-1" />
                          Phản hồi
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setSelectedProject(project)}
                        >
                          <Eye className="size-3 mr-1" />
                          Chi tiết
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <h2 className="text-xl font-semibold">Phân tích hiệu quả</h2>
          
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <FileText className="size-8 text-blue-600" />
                  <div>
                    <div className="text-2xl font-bold">{topics.length}</div>
                    <div className="text-sm text-muted-foreground">Đề tài đã đăng</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Users className="size-8 text-green-600" />
                  <div>
                    <div className="text-2xl font-bold">
                      {topics.reduce((sum, topic) => sum + topic.currentStudents, 0)}
                    </div>
                    <div className="text-sm text-muted-foreground">Sinh viên tham gia</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="size-8 text-purple-600" />
                  <div>
                    <div className="text-2xl font-bold">{projects.length}</div>
                    <div className="text-sm text-muted-foreground">Dự án đang chạy</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="size-8 text-orange-600" />
                  <div>
                    <div className="text-2xl font-bold">
                      {Math.round(projects.reduce((sum, p) => sum + p.progress, 0) / projects.length)}%
                    </div>
                    <div className="text-sm text-muted-foreground">Tiến độ TB</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Hiệu suất theo thời gian</CardTitle>
                <CardDescription>Số dự án và mức độ hài lòng</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="projects" stroke="#8884d8" name="Dự án" />
                    <Line type="monotone" dataKey="completed" stroke="#82ca9d" name="Hoàn thành" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Mức độ hài lòng</CardTitle>
                <CardDescription>Đánh giá từ sinh viên tham gia</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis domain={[0, 10]} />
                    <Tooltip />
                    <Bar dataKey="satisfaction" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Thống kê đề tài</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Đã duyệt</span>
                    <span className="text-sm font-medium">
                      {topics.filter(t => t.status === 'approved').length}
                    </span>
                  </div>
                  <Progress value={(topics.filter(t => t.status === 'approved').length / topics.length) * 100} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Chờ duyệt</span>
                    <span className="text-sm font-medium">
                      {topics.filter(t => t.status === 'pending').length}
                    </span>
                  </div>
                  <Progress value={(topics.filter(t => t.status === 'pending').length / topics.length) * 100} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Có sinh viên đăng ký</span>
                    <span className="text-sm font-medium">
                      {topics.filter(t => t.currentStudents > 0).length}
                    </span>
                  </div>
                  <Progress value={(topics.filter(t => t.currentStudents > 0).length / topics.length) * 100} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Topic Detail Dialog */}
      {selectedTopic && (
        <Dialog open={!!selectedTopic} onOpenChange={() => setSelectedTopic(null)}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{selectedTopic.title}</DialogTitle>
              <DialogDescription>Chi tiết đề tài và danh sách ứng viên</DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div>
                <h4 className="font-medium mb-2">Mô tả dự án</h4>
                <p className="text-muted-foreground">{selectedTopic.description}</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-2">Thông tin dự án</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Số sinh viên:</span>
                      <span>{selectedTopic.currentStudents}/{selectedTopic.maxStudents}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Thời gian:</span>
                      <span>{selectedTopic.duration} tuần</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Hình thức:</span>
                      <span>{getLocationText(selectedTopic.location)}</span>
                    </div>
                    {selectedTopic.budget && (
                      <div className="flex justify-between">
                        <span>Ngân sách:</span>
                        <span>{formatCurrency(selectedTopic.budget)}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">Yêu cầu kỹ năng</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedTopic.requirements.map((req) => (
                      <Badge key={req} variant="outline">
                        {req}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">Công nghệ sử dụng</h4>
                <div className="flex flex-wrap gap-1">
                  {selectedTopic.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-medium mb-3">Đơn ứng tuyển ({selectedTopic.applications.length})</h4>
                <div className="space-y-3">
                  {selectedTopic.applications.map((application) => (
                    <div key={application.id} className="p-3 border rounded-lg">
                      <div className="flex items-start justify-between">
                        <div>
                          <h5 className="font-medium">{application.studentName}</h5>
                          <p className="text-sm text-muted-foreground">
                            {application.studentId} • GPA: {application.gpa}
                          </p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {application.skills.slice(0, 3).map((skill) => (
                              <Badge key={skill} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <Badge className={
                          application.status === 'accepted' ? 'text-green-600 bg-green-100' :
                          application.status === 'rejected' ? 'text-red-600 bg-red-100' :
                          'text-yellow-600 bg-yellow-100'
                        }>
                          {application.status === 'accepted' ? 'Đã chấp nhận' :
                           application.status === 'rejected' ? 'Đã từ chối' : 'Chờ xét duyệt'}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
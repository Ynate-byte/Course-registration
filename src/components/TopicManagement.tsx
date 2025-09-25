import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Trash2, 
  Check, 
  X, 
  Clock,
  Users,
  BookOpen,
  Building,
  Star,
  Calendar,
  Tag
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface Topic {
  id: string;
  title: string;
  description: string;
  supervisor: {
    name: string;
    avatar?: string;
    department: string;
  };
  company?: {
    name: string;
    logo?: string;
  };
  status: 'draft' | 'pending' | 'approved' | 'rejected' | 'taken';
  maxStudents: number;
  currentStudents: number;
  technologies: string[];
  requirements: string[];
  createdAt: string;
  deadline?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  type: 'academic' | 'industry';
}

const mockTopics: Topic[] = [
  {
    id: '1',
    title: 'Hệ thống quản lý thư viện số',
    description: 'Xây dựng hệ thống quản lý thư viện số hoàn chỉnh với các chức năng tìm kiếm, mượn trả sách, quản lý độc giả và báo cáo thống kê.',
    supervisor: {
      name: 'TS. Nguyễn Văn An',
      avatar: '',
      department: 'Khoa CNTT'
    },
    status: 'approved',
    maxStudents: 3,
    currentStudents: 0,
    technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
    requirements: ['HTML/CSS', 'JavaScript', 'Database'],
    createdAt: '2024-01-10',
    deadline: '2024-02-15',
    difficulty: 'intermediate',
    type: 'academic'
  },
  {
    id: '2',
    title: 'Ứng dụng mobile quản lý tài chính cá nhân',
    description: 'Phát triển ứng dụng di động giúp người dùng theo dõi thu chi, lập kế hoạch tài chính và đưa ra các gợi ý tiết kiệm thông minh.',
    supervisor: {
      name: 'ThS. Trần Thị Bình',
      avatar: '',
      department: 'Khoa CNTT'
    },
    company: {
      name: 'FinTech Vietnam',
      logo: ''
    },
    status: 'approved',
    maxStudents: 2,
    currentStudents: 2,
    technologies: ['React Native', 'Firebase', 'Chart.js'],
    requirements: ['Mobile Development', 'UI/UX', 'API Integration'],
    createdAt: '2024-01-12',
    deadline: '2024-02-20',
    difficulty: 'advanced',
    type: 'industry'
  },
  {
    id: '3',
    title: 'Chatbot hỗ trợ học tập với AI',
    description: 'Xây dựng chatbot thông minh sử dụng AI để hỗ trợ sinh viên trong việc học tập, trả lời câu hỏi và đưa ra lời khuyên học tập.',
    supervisor: {
      name: 'PGS.TS. Lê Văn Cường',
      avatar: '',
      department: 'Khoa CNTT'
    },
    status: 'pending',
    maxStudents: 4,
    currentStudents: 0,
    technologies: ['Python', 'TensorFlow', 'NLP', 'FastAPI'],
    requirements: ['Machine Learning', 'Python', 'Natural Language Processing'],
    createdAt: '2024-01-15',
    deadline: '2024-02-25',
    difficulty: 'advanced',
    type: 'academic'
  },
  {
    id: '4',
    title: 'Dashboard analytics cho e-commerce',
    description: 'Phát triển dashboard phân tích dữ liệu bán hàng, hành vi khách hàng và dự đoán xu hướng cho các trang thương mại điện tử.',
    supervisor: {
      name: 'TS. Phạm Thị Diệu',
      avatar: '',
      department: 'Khoa CNTT'
    },
    company: {
      name: 'E-Commerce Solutions',
      logo: ''
    },
    status: 'approved',
    maxStudents: 3,
    currentStudents: 1,
    technologies: ['Vue.js', 'D3.js', 'Python', 'PostgreSQL'],
    requirements: ['Data Visualization', 'Statistical Analysis', 'Web Development'],
    createdAt: '2024-01-08',
    deadline: '2024-02-10',
    difficulty: 'intermediate',
    type: 'industry'
  }
];

const statusColors = {
  draft: 'bg-gray-500',
  pending: 'bg-yellow-500',
  approved: 'bg-green-500', 
  rejected: 'bg-red-500',
  taken: 'bg-blue-500'
};

const statusLabels = {
  draft: 'Nháp',
  pending: 'Chờ duyệt',
  approved: 'Đã duyệt',
  rejected: 'Từ chối',
  taken: 'Đã nhận'
};

const difficultyLabels = {
  beginner: 'Cơ bản',
  intermediate: 'Trung bình',
  advanced: 'Nâng cao'
};

const difficultyColors = {
  beginner: 'bg-green-100 text-green-800',
  intermediate: 'bg-yellow-100 text-yellow-800',
  advanced: 'bg-red-100 text-red-800'
};

export function TopicManagement({ userRole }: { userRole: 'student' | 'teacher' | 'admin' | 'company' }) {
  const [topics, setTopics] = useState<Topic[]>(mockTopics);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid');
  
  const [newTopic, setNewTopic] = useState({
    title: '',
    description: '',
    maxStudents: 1,
    technologies: '',
    requirements: '',
    deadline: '',
    difficulty: 'intermediate' as Topic['difficulty']
  });

  const filteredTopics = topics.filter(topic => {
    const matchesSearch = topic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         topic.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         topic.supervisor.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || topic.status === filterStatus;
    const matchesType = filterType === 'all' || topic.type === filterType;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleApprove = (topicId: string) => {
    setTopics(prev => prev.map(topic => 
      topic.id === topicId ? { ...topic, status: 'approved' as const } : topic
    ));
  };

  const handleReject = (topicId: string) => {
    setTopics(prev => prev.map(topic => 
      topic.id === topicId ? { ...topic, status: 'rejected' as const } : topic
    ));
  };

  const handleRegister = (topicId: string) => {
    setTopics(prev => prev.map(topic => 
      topic.id === topicId 
        ? { ...topic, currentStudents: topic.currentStudents + 1 }
        : topic
    ));
  };

  const handleCreateTopic = () => {
    const topic: Topic = {
      id: Date.now().toString(),
      title: newTopic.title,
      description: newTopic.description,
      supervisor: {
        name: userRole === 'teacher' ? 'Bạn' : 'GV. Nguyễn Văn A',
        department: 'Khoa CNTT'
      },
      company: userRole === 'company' ? { name: 'Công ty của bạn' } : undefined,
      status: 'pending',
      maxStudents: newTopic.maxStudents,
      currentStudents: 0,
      technologies: newTopic.technologies.split(',').map(t => t.trim()),
      requirements: newTopic.requirements.split(',').map(r => r.trim()),
      createdAt: new Date().toISOString().split('T')[0],
      deadline: newTopic.deadline,
      difficulty: newTopic.difficulty,
      type: userRole === 'company' ? 'industry' : 'academic'
    };

    setTopics(prev => [topic, ...prev]);
    setIsCreateDialogOpen(false);
    setNewTopic({
      title: '',
      description: '',
      maxStudents: 1,
      technologies: '',
      requirements: '',
      deadline: '',
      difficulty: 'intermediate'
    });
  };

  const TopicCard = ({ topic }: { topic: Topic }) => (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -4 }}
      className="group"
    >
      <Card className="h-full hover:shadow-lg transition-all duration-200">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-lg mb-2 line-clamp-2">{topic.title}</CardTitle>
              <div className="flex items-center space-x-2 mb-2">
                <Avatar className="size-6">
                  <AvatarImage src={topic.supervisor.avatar} />
                  <AvatarFallback className="text-xs">
                    {topic.supervisor.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm text-muted-foreground">{topic.supervisor.name}</span>
              </div>
              {topic.company && (
                <div className="flex items-center space-x-2">
                  <Building className="size-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{topic.company.name}</span>
                </div>
              )}
            </div>
            <div className="flex flex-col items-end space-y-2">
              <Badge className={`${statusColors[topic.status]} text-white`}>
                {statusLabels[topic.status]}
              </Badge>
              <Badge variant="outline" className={difficultyColors[topic.difficulty]}>
                {difficultyLabels[topic.difficulty]}
              </Badge>
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-0">
          <CardDescription className="mb-4 line-clamp-3">
            {topic.description}
          </CardDescription>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-1">
                <Users className="size-4 text-muted-foreground" />
                <span>{topic.currentStudents}/{topic.maxStudents} sinh viên</span>
              </div>
              {topic.deadline && (
                <div className="flex items-center space-x-1 text-muted-foreground">
                  <Calendar className="size-4" />
                  <span>{new Date(topic.deadline).toLocaleDateString('vi-VN')}</span>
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
              <div className="flex space-x-1">
                <Button variant="outline" size="sm" onClick={() => setSelectedTopic(topic)}>
                  <Eye className="size-3 mr-1" />
                  Xem
                </Button>
                
                {userRole === 'student' && topic.status === 'approved' && topic.currentStudents < topic.maxStudents && (
                  <Button size="sm" onClick={() => handleRegister(topic.id)}>
                    Đăng ký
                  </Button>
                )}
                
                {userRole === 'admin' && topic.status === 'pending' && (
                  <>
                    <Button size="sm" variant="outline" onClick={() => handleApprove(topic.id)}>
                      <Check className="size-3 mr-1" />
                      Duyệt
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleReject(topic.id)}>
                      <X className="size-3 mr-1" />
                      Từ chối
                    </Button>
                  </>
                )}
                
                {(userRole === 'teacher' || userRole === 'company') && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Edit className="size-3" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem>Chỉnh sửa</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="size-3 mr-2" />
                        Xóa
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
              
              {topic.type === 'industry' && (
                <Badge variant="outline" className="text-xs">
                  <Building className="size-3 mr-1" />
                  Doanh nghiệp
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">
            {userRole === 'student' && 'Danh sách đề tài'}
            {userRole === 'teacher' && 'Quản lý đề tài'}
            {userRole === 'admin' && 'Duyệt đề tài'}
            {userRole === 'company' && 'Đề tài doanh nghiệp'}
          </h1>
          <p className="text-muted-foreground">
            {filteredTopics.length} đề tài được tìm thấy
          </p>
        </div>

        {(userRole === 'teacher' || userRole === 'company') && (
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="size-4 mr-2" />
                Tạo đề tài mới
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Tạo đề tài mới</DialogTitle>
                <DialogDescription>
                  Điền thông tin để tạo đề tài mới cho sinh viên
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
                    placeholder="Mô tả mục tiêu, yêu cầu và kết quả mong đợi..."
                    rows={4}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="maxStudents">Số lượng sinh viên tối đa</Label>
                    <Input
                      id="maxStudents"
                      type="number"
                      min="1"
                      max="5"
                      value={newTopic.maxStudents}
                      onChange={(e) => setNewTopic(prev => ({ ...prev, maxStudents: parseInt(e.target.value) || 1 }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="difficulty">Độ khó</Label>
                    <Select value={newTopic.difficulty} onValueChange={(value: Topic['difficulty']) => 
                      setNewTopic(prev => ({ ...prev, difficulty: value }))
                    }>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Cơ bản</SelectItem>
                        <SelectItem value="intermediate">Trung bình</SelectItem>
                        <SelectItem value="advanced">Nâng cao</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="technologies">Công nghệ sử dụng</Label>
                  <Input
                    id="technologies"
                    value={newTopic.technologies}
                    onChange={(e) => setNewTopic(prev => ({ ...prev, technologies: e.target.value }))}
                    placeholder="React, Node.js, MongoDB,..."
                  />
                </div>
                <div>
                  <Label htmlFor="requirements">Yêu cầu kiến thức</Label>
                  <Input
                    id="requirements"
                    value={newTopic.requirements}
                    onChange={(e) => setNewTopic(prev => ({ ...prev, requirements: e.target.value }))}
                    placeholder="HTML/CSS, JavaScript, Database,..."
                  />
                </div>
                <div>
                  <Label htmlFor="deadline">Hạn đăng ký</Label>
                  <Input
                    id="deadline"
                    type="date"
                    value={newTopic.deadline}
                    onChange={(e) => setNewTopic(prev => ({ ...prev, deadline: e.target.value }))}
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    Hủy
                  </Button>
                  <Button onClick={handleCreateTopic}>
                    Tạo đề tài
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Tìm kiếm đề tài..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Trạng thái" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả trạng thái</SelectItem>
            <SelectItem value="pending">Chờ duyệt</SelectItem>
            <SelectItem value="approved">Đã duyệt</SelectItem>
            <SelectItem value="rejected">Từ chối</SelectItem>
            <SelectItem value="taken">Đã nhận</SelectItem>
          </SelectContent>
        </Select>

        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Loại đề tài" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả loại</SelectItem>
            <SelectItem value="academic">Học thuật</SelectItem>
            <SelectItem value="industry">Doanh nghiệp</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Topic Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {filteredTopics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </AnimatePresence>
      </div>

      {filteredTopics.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="size-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">Không tìm thấy đề tài</h3>
          <p className="text-muted-foreground">
            Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm
          </p>
        </div>
      )}

      {/* Topic Detail Dialog */}
      {selectedTopic && (
        <Dialog open={!!selectedTopic} onOpenChange={() => setSelectedTopic(null)}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-xl">{selectedTopic.title}</DialogTitle>
              <DialogDescription>
                Thông tin chi tiết về đề tài và yêu cầu thực hiện
              </DialogDescription>
              <div className="flex items-center space-x-2">
                <Badge className={`${statusColors[selectedTopic.status]} text-white`}>
                  {statusLabels[selectedTopic.status]}
                </Badge>
                <Badge variant="outline" className={difficultyColors[selectedTopic.difficulty]}>
                  {difficultyLabels[selectedTopic.difficulty]}
                </Badge>
                {selectedTopic.type === 'industry' && (
                  <Badge variant="outline">
                    <Building className="size-3 mr-1" />
                    Doanh nghiệp
                  </Badge>
                )}
              </div>
            </DialogHeader>

            <div className="space-y-6">
              <div>
                <h4 className="font-medium mb-2">Mô tả chi tiết</h4>
                <p className="text-muted-foreground">{selectedTopic.description}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-2">Thông tin giảng viên</h4>
                  <div className="flex items-center space-x-3 p-3 border rounded-lg">
                    <Avatar>
                      <AvatarImage src={selectedTopic.supervisor.avatar} />
                      <AvatarFallback>
                        {selectedTopic.supervisor.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{selectedTopic.supervisor.name}</p>
                      <p className="text-sm text-muted-foreground">{selectedTopic.supervisor.department}</p>
                    </div>
                  </div>
                </div>

                {selectedTopic.company && (
                  <div>
                    <h4 className="font-medium mb-2">Thông tin doanh nghiệp</h4>
                    <div className="flex items-center space-x-3 p-3 border rounded-lg">
                      <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Building className="size-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{selectedTopic.company.name}</p>
                        <p className="text-sm text-muted-foreground">Đối tác doanh nghiệp</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <h4 className="font-medium mb-2">Công nghệ sử dụng</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedTopic.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Yêu cầu kiến thức</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedTopic.requirements.map((req) => (
                    <Badge key={req} variant="outline">
                      {req}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold">{selectedTopic.currentStudents}/{selectedTopic.maxStudents}</div>
                  <div className="text-sm text-muted-foreground">Sinh viên</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{difficultyLabels[selectedTopic.difficulty]}</div>
                  <div className="text-sm text-muted-foreground">Độ khó</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">
                    {selectedTopic.deadline ? new Date(selectedTopic.deadline).toLocaleDateString('vi-VN') : 'N/A'}
                  </div>
                  <div className="text-sm text-muted-foreground">Hạn đăng ký</div>
                </div>
              </div>

              {userRole === 'student' && selectedTopic.status === 'approved' && selectedTopic.currentStudents < selectedTopic.maxStudents && (
                <div className="flex justify-end">
                  <Button onClick={() => handleRegister(selectedTopic.id)}>
                    <Users className="size-4 mr-2" />
                    Đăng ký đề tài này
                  </Button>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
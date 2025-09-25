import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  Search, 
  Filter, 
  SortAsc, 
  SortDesc, 
  Calendar, 
  User, 
  Building2, 
  Eye,
  Users,
  Clock,
  Star,
  Tag,
  Download,
  Send,
  CheckCircle,
  AlertCircle,
  Target,
  FileText,
  Award,
  BarChart3,
  Save,
  X
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { useAuth } from './AuthContext';
import { toast } from "sonner@2.0.3";

interface Topic {
  id: string;
  title: string;
  description: string;
  objectives: string;
  expectedOutcome: string;
  supervisor: string;
  supervisorAvatar?: string;
  supervisorEmail?: string;
  company?: string;
  status: 'available' | 'assigned' | 'completed' | 'cancelled';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  category: string;
  tags: string[];
  requirements: string[];
  skills: string[];
  maxStudents: number;
  currentStudents: number;
  createdAt: string;
  deadline: string;
  estimatedDuration: string;
  featured?: boolean;
}

const mockAllTopics: Topic[] = [
  {
    id: '1',
    title: 'Hệ thống Recommendation Engine cho E-commerce',
    description: 'Xây dựng hệ thống gợi ý sản phẩm thông minh sử dụng Machine Learning và Collaborative Filtering để cải thiện trải nghiệm mua sắm của khách hàng.',
    objectives: 'Nghiên cứu và triển khai các thuật toán Machine Learning để xây dựng hệ thống gợi ý sản phẩm với độ chính xác cao. Tích hợp hệ thống với database thực tế và đánh giá hiệu suất.',
    expectedOutcome: 'Hệ thống recommendation hoàn chỉnh với độ chính xác > 85%, API RESTful, dashboard quản trị và báo cáo phân tích chi tiết.',
    supervisor: 'PGS.TS. Nguyễn Minh Hạnh',
    supervisorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    supervisorEmail: 'nguyenminhhann@uit.edu.vn',
    company: 'VinCommerce',
    status: 'available',
    difficulty: 'advanced',
    category: 'Machine Learning',
    tags: ['ML', 'Recommendation', 'Python', 'TensorFlow', 'E-commerce'],
    requirements: ['Python programming', 'Machine Learning cơ bản', 'SQL', 'Git'],
    skills: ['Python', 'TensorFlow', 'Pandas', 'SQL', 'REST API'],
    maxStudents: 2,
    currentStudents: 0,
    createdAt: '2024-01-20',
    deadline: '2024-06-30',
    estimatedDuration: '6 tháng',
    featured: true
  },
  {
    id: '2',
    title: 'Ứng dụng AR/VR cho Giáo dục Trực tuyến',
    description: 'Phát triển ứng dụng thực tế ảo và thực tế tăng cường để tạo ra các bài học tương tác trong môi trường 3D, giúp sinh viên học tập hiệu quả hơn.',
    objectives: 'Tạo ra các môi trường học tập ảo tương tác, phát triển giao diện người dùng trực quan và đánh giá hiệu quả học tập qua công nghệ AR/VR.',
    expectedOutcome: 'Ứng dụng AR/VR hoàn chỉnh với 3-5 bài học mẫu, hỗ trợ đa nền tảng và có hệ thống đánh giá học tập tích hợp.',
    supervisor: 'TS. Lê Thị Minh Châu',
    supervisorAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
    supervisorEmail: 'lethiminhchau@uit.edu.vn',
    status: 'available',
    difficulty: 'intermediate',
    category: 'AR/VR',
    tags: ['Unity', 'C#', 'AR', 'VR', 'Education'],
    requirements: ['Unity/Unreal Engine', 'C# hoặc C++', 'Computer Graphics cơ bản'],
    skills: ['Unity', 'C#', 'AR Foundation', 'VR SDKs', '3D Modeling'],
    maxStudents: 3,
    currentStudents: 1,
    createdAt: '2024-01-18',
    deadline: '2024-07-15',
    estimatedDuration: '5 tháng'
  },
  {
    id: '3',
    title: 'Blockchain-based Supply Chain Management',
    description: 'Thiết kế và triển khai hệ thống quản lý chuỗi cung ứng sử dụng công nghệ Blockchain để đảm bảo tính minh bạch và truy xuất nguồn gốc.',
    objectives: 'Phát triển smart contracts và dApp để quản lý chuỗi cung ứng hiệu quả',
    expectedOutcome: 'Hệ thống blockchain hoàn chỉnh với giao diện web và mobile',
    supervisor: 'ThS. Trần Văn Đức',
    supervisorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    company: 'Supply Chain Solutions',
    status: 'assigned',
    difficulty: 'advanced',
    category: 'Blockchain',
    tags: ['Blockchain', 'Smart Contracts', 'Solidity', 'Supply Chain'],
    requirements: ['Blockchain fundamentals', 'Solidity', 'Web3.js', 'Node.js'],
    skills: ['Blockchain', 'Solidity', 'Web3.js', 'Node.js'],
    maxStudents: 2,
    currentStudents: 2,
    createdAt: '2024-01-15',
    deadline: '2024-08-01',
    estimatedDuration: '7 tháng'
  },
  {
    id: '4',
    title: 'IoT Smart Home Automation System',
    description: 'Xây dựng hệ thống nhà thông minh hoàn chỉnh với các cảm biến IoT, điều khiển từ xa qua mobile app và tích hợp AI để tự động hóa.',
    objectives: 'Thiết kế và triển khai hệ thống IoT cho nhà thông minh',
    expectedOutcome: 'Hệ thống nhà thông minh hoàn chỉnh với mobile app',
    supervisor: 'TS. Phạm Quốc Cường',
    status: 'available',
    difficulty: 'intermediate',
    category: 'IoT',
    tags: ['IoT', 'Arduino', 'Raspberry Pi', 'Mobile App', 'AI'],
    requirements: ['Electronics cơ bản', 'Programming (Python/C)', 'Mobile development'],
    skills: ['IoT', 'Arduino', 'Raspberry Pi', 'Mobile App', 'AI'],
    maxStudents: 4,
    currentStudents: 2,
    createdAt: '2024-01-12',
    deadline: '2024-06-20',
    estimatedDuration: '4 tháng'
  },
  {
    id: '5',
    title: 'Cybersecurity Threat Detection System',
    description: 'Phát triển hệ thống phát hiện và phòng chống các mối đe dọa mạng sử dụng AI và Machine Learning để phân tích hành vi bất thường.',
    objectives: 'Xây dựng hệ thống AI để phát hiện và ngăn chặn tấn công mạng',
    expectedOutcome: 'Hệ thống bảo mật thông minh với khả năng phát hiện real-time',
    supervisor: 'PGS. Vũ Thành Nam',
    status: 'available',
    difficulty: 'advanced',
    category: 'Cybersecurity',
    tags: ['Security', 'AI', 'Network', 'Python', 'Threat Detection'],
    requirements: ['Network Security', 'Python', 'Machine Learning', 'Linux'],
    skills: ['Security', 'AI', 'Network', 'Python', 'Threat Detection'],
    maxStudents: 2,
    currentStudents: 0,
    createdAt: '2024-01-10',
    deadline: '2024-07-31',
    estimatedDuration: '6 tháng',
    featured: true
  }
];

const statusConfig = {
  'available': { label: 'Có sẵn', color: 'bg-green-100 text-green-800' },
  'assigned': { label: 'Đã giao', color: 'bg-blue-100 text-blue-800' },
  'completed': { label: 'Hoàn thành', color: 'bg-purple-100 text-purple-800' },
  'cancelled': { label: 'Đã hủy', color: 'bg-red-100 text-red-800' }
};

const difficultyConfig = {
  'beginner': { label: 'Cơ bản', color: 'bg-green-100 text-green-800' },
  'intermediate': { label: 'Trung bình', color: 'bg-yellow-100 text-yellow-800' },
  'advanced': { label: 'Nâng cao', color: 'bg-red-100 text-red-800' }
};

interface AllTopicsProps {
  userRole: 'teacher' | 'admin';
}

export function AllTopics({ userRole }: AllTopicsProps) {
  const [topics, setTopics] = useState<Topic[]>(mockAllTopics);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('newest');
  const [viewTab, setViewTab] = useState<string>('all');
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false);
  const [selectedTopicForAssign, setSelectedTopicForAssign] = useState<Topic | null>(null);
  const [assignForm, setAssignForm] = useState({
    studentId: '',
    studentName: '',
    studentEmail: '',
    notes: ''
  });
  const { user } = useAuth();

  const categories = [...new Set(topics.map(topic => topic.category))];

  const filteredTopics = topics.filter(topic => {
    const matchesSearch = topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         topic.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         topic.supervisor.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         topic.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || topic.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || topic.category === categoryFilter;
    const matchesDifficulty = difficultyFilter === 'all' || topic.difficulty === difficultyFilter;
    const matchesTab = viewTab === 'all' || 
                      (viewTab === 'available' && topic.status === 'available') ||
                      (viewTab === 'featured' && topic.featured);
    
    return matchesSearch && matchesStatus && matchesCategory && matchesDifficulty && matchesTab;
  });

  const sortedTopics = [...filteredTopics].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'oldest':
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      case 'deadline':
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      case 'popular':
        return b.currentStudents - a.currentStudents;
      default:
        return 0;
    }
  });

  const handleViewTopic = (topicId: string) => {
    const topic = topics.find(t => t.id === topicId);
    if (topic) {
      setSelectedTopic(topic);
    }
  };

  const handleAssignTopic = (topicId: string) => {
    const topic = topics.find(t => t.id === topicId);
    if (topic) {
      setSelectedTopicForAssign(topic);
      setIsAssignDialogOpen(true);
    }
  };

  const handleConfirmAssign = () => {
    if (!assignForm.studentId || !assignForm.studentName || !assignForm.studentEmail) {
      toast.error('Vui lòng điền đầy đủ thông tin sinh viên');
      return;
    }

    // Update topic status and student count
    setTopics(prev => prev.map(topic => 
      topic.id === selectedTopicForAssign?.id 
        ? { 
            ...topic, 
            status: topic.currentStudents + 1 >= topic.maxStudents ? 'assigned' as const : 'available' as const,
            currentStudents: topic.currentStudents + 1
          }
        : topic
    ));

    toast.success(`Đã giao đề tài "${selectedTopicForAssign?.title}" cho sinh viên ${assignForm.studentName}`);
    
    // Reset form
    setAssignForm({ studentId: '', studentName: '', studentEmail: '', notes: '' });
    setIsAssignDialogOpen(false);
    setSelectedTopicForAssign(null);
  };

  const handleExportTopics = () => {
    toast.success('Xuất danh sách đề tài thành công');
  };

  const getAvailableSlots = (topic: Topic) => {
    return topic.maxStudents - topic.currentStudents;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Tất cả đề tài</h1>
          <p className="text-muted-foreground mt-1">
            Quản lý và theo dõi tất cả đề tài trong hệ thống
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExportTopics}>
            <Download className="size-4 mr-2" />
            Xuất danh sách
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <BookOpen className="size-5 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Tổng đề tài</p>
                <p className="text-2xl font-bold">{topics.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="size-5 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Có sẵn</p>
                <p className="text-2xl font-bold">
                  {topics.filter(t => t.status === 'available').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="size-5 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Đã giao</p>
                <p className="text-2xl font-bold">
                  {topics.filter(t => t.status === 'assigned').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Star className="size-5 text-purple-500" />
              <div>
                <p className="text-sm text-muted-foreground">Nổi bật</p>
                <p className="text-2xl font-bold">
                  {topics.filter(t => t.featured).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={viewTab} onValueChange={setViewTab}>
        <TabsList>
          <TabsTrigger value="all">Tất cả</TabsTrigger>
          <TabsTrigger value="available">Có sẵn</TabsTrigger>
          <TabsTrigger value="featured">Nổi bật</TabsTrigger>
        </TabsList>
        
        {/* Filters */}
        <Card className="mt-4">
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
              <div className="lg:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input
                    placeholder="Tìm kiếm đề tài, giảng viên..."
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
                  <SelectItem value="available">Có sẵn</SelectItem>
                  <SelectItem value="assigned">Đã giao</SelectItem>
                  <SelectItem value="completed">Hoàn thành</SelectItem>
                  <SelectItem value="cancelled">Đã hủy</SelectItem>
                </SelectContent>
              </Select>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Danh mục" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả danh mục</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Độ khó" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả độ khó</SelectItem>
                  <SelectItem value="beginner">Cơ bản</SelectItem>
                  <SelectItem value="intermediate">Trung bình</SelectItem>
                  <SelectItem value="advanced">Nâng cao</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sắp xếp" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Mới nhất</SelectItem>
                  <SelectItem value="oldest">Cũ nhất</SelectItem>
                  <SelectItem value="deadline">Hạn nộp</SelectItem>
                  <SelectItem value="popular">Phổ biến</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <TabsContent value={viewTab} className="space-y-4">
          {/* Topics List */}
          <div className="space-y-4">
            {sortedTopics.map((topic, index) => (
              <motion.div
                key={topic.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="hover:shadow-md transition-all duration-200">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 space-y-3">
                        {/* Title and Badges */}
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-lg font-semibold">{topic.title}</h3>
                              {topic.featured && <Star className="size-4 text-yellow-500" />}
                            </div>
                            <div className="flex flex-wrap gap-2 mb-3">
                              <Badge className={statusConfig[topic.status].color}>
                                {statusConfig[topic.status].label}
                              </Badge>
                              <Badge className={difficultyConfig[topic.difficulty].color}>
                                {difficultyConfig[topic.difficulty].label}
                              </Badge>
                              <Badge variant="outline">{topic.category}</Badge>
                            </div>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-muted-foreground line-clamp-2">
                          {topic.description}
                        </p>

                        {/* Info Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                          <div className="flex items-center">
                            <Avatar className="size-6 mr-2">
                              <AvatarImage src={topic.supervisorAvatar} />
                              <AvatarFallback>
                                <User className="size-3" />
                              </AvatarFallback>
                            </Avatar>
                            <span className="truncate">{topic.supervisor}</span>
                          </div>
                          {topic.company && (
                            <div className="flex items-center">
                              <Building2 className="size-4 mr-2 text-muted-foreground" />
                              <span className="truncate">{topic.company}</span>
                            </div>
                          )}
                          <div className="flex items-center">
                            <Users className="size-4 mr-2 text-muted-foreground" />
                            <span>
                              {topic.currentStudents}/{topic.maxStudents} sinh viên
                            </span>
                          </div>
                          <div className="flex items-center">
                            <Calendar className="size-4 mr-2 text-muted-foreground" />
                            <span>Hạn: {new Date(topic.deadline).toLocaleDateString('vi-VN')}</span>
                          </div>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1">
                          {topic.tags.map((tag, tagIndex) => (
                            <Badge key={tagIndex} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        {/* Requirements */}
                        <div>
                          <p className="text-sm font-medium mb-1">Yêu cầu:</p>
                          <p className="text-sm text-muted-foreground">
                            {topic.requirements.join(', ')}
                          </p>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col gap-2 ml-4">
                        <Button size="sm" onClick={() => handleViewTopic(topic.id)}>
                          <Eye className="size-4 mr-2" />
                          Xem chi tiết
                        </Button>
                        {userRole === 'admin' && topic.status === 'available' && getAvailableSlots(topic) > 0 && (
                          <Button 
                            variant="outline" 
                            size="sm" 
                            onClick={() => handleAssignTopic(topic.id)}
                          >
                            <Send className="size-4 mr-2" />
                            Giao đề tài
                          </Button>
                        )}
                        {getAvailableSlots(topic) > 0 && topic.status === 'available' && (
                          <div className="text-xs text-center text-green-600 font-medium">
                            Còn {getAvailableSlots(topic)} chỗ
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Empty State */}
          {sortedTopics.length === 0 && (
            <div className="text-center py-12">
              <BookOpen className="size-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">Không có đề tài nào</h3>
              <p className="text-muted-foreground">
                {searchQuery ? 'Không tìm thấy đề tài phù hợp với bộ lọc đã chọn.' : 'Chưa có đề tài nào trong hệ thống.'}
              </p>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Topic Detail Dialog */}
      {selectedTopic && (
        <Dialog open={!!selectedTopic} onOpenChange={() => setSelectedTopic(null)}>
          <DialogContent className="max-w-5xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <DialogTitle className="text-xl pr-8">{selectedTopic.title}</DialogTitle>
                  <DialogDescription>
                    Xem thông tin chi tiết và quản lý đề tài {selectedTopic.title}
                  </DialogDescription>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge className={statusConfig[selectedTopic.status].color}>
                      {statusConfig[selectedTopic.status].label}
                    </Badge>
                    <Badge className={difficultyConfig[selectedTopic.difficulty].color}>
                      {difficultyConfig[selectedTopic.difficulty].label}
                    </Badge>
                    <Badge variant="outline">{selectedTopic.category}</Badge>
                    {selectedTopic.featured && (
                      <Badge className="bg-yellow-100 text-yellow-800">
                        <Star className="size-3 mr-1" />
                        Nổi bật
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </DialogHeader>

            <div className="space-y-6">
              {/* Overview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center mb-2">
                    <User className="size-4 mr-2 text-muted-foreground" />
                    <Label>Giảng viên hướng dẫn</Label>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Avatar className="size-8">
                      <AvatarImage src={selectedTopic.supervisorAvatar} />
                      <AvatarFallback>
                        <User className="size-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{selectedTopic.supervisor}</p>
                      {selectedTopic.supervisorEmail && (
                        <p className="text-xs text-muted-foreground">{selectedTopic.supervisorEmail}</p>
                      )}
                    </div>
                  </div>
                </div>

                {selectedTopic.company && (
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center mb-2">
                      <Building2 className="size-4 mr-2 text-muted-foreground" />
                      <Label>Đối tác</Label>
                    </div>
                    <p className="font-medium">{selectedTopic.company}</p>
                  </div>
                )}

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center mb-2">
                    <Users className="size-4 mr-2 text-muted-foreground" />
                    <Label>Số lượng sinh viên</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <p className="font-medium">{selectedTopic.currentStudents}/{selectedTopic.maxStudents}</p>
                    {selectedTopic.currentStudents < selectedTopic.maxStudents && (
                      <Badge className="bg-green-100 text-green-800 text-xs">
                        Còn {selectedTopic.maxStudents - selectedTopic.currentStudents} chỗ
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center mb-2">
                    <Clock className="size-4 mr-2 text-muted-foreground" />
                    <Label>Thời gian thực hiện</Label>
                  </div>
                  <p className="font-medium">{selectedTopic.estimatedDuration}</p>
                  <p className="text-sm text-muted-foreground">
                    Hạn: {new Date(selectedTopic.deadline).toLocaleDateString('vi-VN')}
                  </p>
                </div>
              </div>

              {/* Main Content */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Main Info */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Description */}
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center mb-3">
                      <FileText className="size-4 mr-2 text-muted-foreground" />
                      <Label>Mô tả chi tiết</Label>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {selectedTopic.description}
                    </p>
                  </div>

                  {/* Objectives */}
                  {selectedTopic.objectives && (
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center mb-3">
                        <Target className="size-4 mr-2 text-muted-foreground" />
                        <Label>Mục tiêu cụ thể</Label>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {selectedTopic.objectives}
                      </p>
                    </div>
                  )}

                  {/* Expected Outcome */}
                  {selectedTopic.expectedOutcome && (
                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center mb-3">
                        <Award className="size-4 mr-2 text-muted-foreground" />
                        <Label>Kết quả mong đợi</Label>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {selectedTopic.expectedOutcome}
                      </p>
                    </div>
                  )}
                </div>

                {/* Right Column - Additional Info */}
                <div className="space-y-6">
                  {/* Requirements */}
                  <div className="p-4 border rounded-lg">
                    <Label className="flex items-center mb-3">
                      <CheckCircle className="size-4 mr-2 text-muted-foreground" />
                      Yêu cầu
                    </Label>
                    <ul className="space-y-1">
                      {selectedTopic.requirements.map((req, index) => (
                        <li key={index} className="text-sm text-muted-foreground">
                          • {req}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skills */}
                  <div className="p-4 border rounded-lg">
                    <Label className="flex items-center mb-3">
                      <Tag className="size-4 mr-2 text-muted-foreground" />
                      Kỹ năng cần thiết
                    </Label>
                    <div className="flex flex-wrap gap-2">
                      {selectedTopic.skills.map((skill, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="p-4 border rounded-lg">
                    <Label className="flex items-center mb-3">
                      <Tag className="size-4 mr-2 text-muted-foreground" />
                      Tags
                    </Label>
                    <div className="flex flex-wrap gap-2">
                      {selectedTopic.tags.map((tag, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  {userRole === 'admin' && selectedTopic.status === 'available' && getAvailableSlots(selectedTopic) > 0 && (
                    <div className="p-4 border rounded-lg">
                      <Button 
                        className="w-full"
                        onClick={() => {
                          setSelectedTopic(null);
                          handleAssignTopic(selectedTopic.id);
                        }}
                      >
                        <Send className="size-4 mr-2" />
                        Giao đề tài cho sinh viên
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Assign Topic Dialog */}
      <Dialog open={isAssignDialogOpen} onOpenChange={setIsAssignDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Giao đề tài cho sinh viên</DialogTitle>
            <DialogDescription>
              Giao đề tài "{selectedTopicForAssign?.title}" cho sinh viên
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="studentId">Mã sinh viên *</Label>
              <Input
                id="studentId"
                value={assignForm.studentId}
                onChange={(e) => setAssignForm(prev => ({ ...prev, studentId: e.target.value }))}
                placeholder="Nhập mã sinh viên..."
              />
            </div>
            
            <div>
              <Label htmlFor="studentName">Họ và tên sinh viên *</Label>
              <Input
                id="studentName"
                value={assignForm.studentName}
                onChange={(e) => setAssignForm(prev => ({ ...prev, studentName: e.target.value }))}
                placeholder="Nhập họ và tên..."
              />
            </div>
            
            <div>
              <Label htmlFor="studentEmail">Email sinh viên *</Label>
              <Input
                id="studentEmail"
                type="email"
                value={assignForm.studentEmail}
                onChange={(e) => setAssignForm(prev => ({ ...prev, studentEmail: e.target.value }))}
                placeholder="student@email.com"
              />
            </div>
            
            <div>
              <Label htmlFor="notes">Ghi chú</Label>
              <Textarea
                id="notes"
                value={assignForm.notes}
                onChange={(e) => setAssignForm(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="Ghi chú thêm (nếu có)..."
                rows={3}
              />
            </div>

            {selectedTopicForAssign && (
              <div className="p-3 bg-muted rounded-lg">
                <div className="text-sm space-y-1">
                  <div><strong>Đề tài:</strong> {selectedTopicForAssign.title}</div>
                  <div><strong>Giảng viên:</strong> {selectedTopicForAssign.supervisor}</div>
                  <div><strong>Số chỗ còn lại:</strong> {getAvailableSlots(selectedTopicForAssign)} chỗ</div>
                </div>
              </div>
            )}
            
            <div className="flex justify-end space-x-2">
              <Button 
                variant="outline" 
                onClick={() => {
                  setIsAssignDialogOpen(false);
                  setAssignForm({ studentId: '', studentName: '', studentEmail: '', notes: '' });
                }}
              >
                <X className="size-4 mr-2" />
                Hủy
              </Button>
              <Button onClick={handleConfirmAssign}>
                <Save className="size-4 mr-2" />
                Giao đề tài
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
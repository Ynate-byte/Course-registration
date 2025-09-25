import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  Plus, 
  Filter, 
  Search, 
  Calendar, 
  User, 
  Building2, 
  Clock,
  Star,
  Users,
  FileText,
  Edit,
  Eye,
  Trash2,
  MoreHorizontal,
  AlertCircle,
  Send,
  X,
  CheckCircle,
  XCircle,
  CalendarIcon
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Calendar as CalendarComponent } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { useAuth } from './AuthContext';
import { toast } from "sonner@2.0.3";

interface Topic {
  id: string;
  title: string;
  description: string;
  objectives: string;
  requirements: string;
  expectedOutcome: string;
  supervisor: string;
  company?: string;
  status: 'draft' | 'pending_approval' | 'approved' | 'in-progress' | 'completed' | 'rejected';
  priority: 'low' | 'medium' | 'high';
  category: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  progress: number;
  members?: number;
  maxMembers: number;
  deadline?: string;
  estimatedDuration: string;
  difficulty: 'easy' | 'medium' | 'hard';
  skills: string[];
}

const mockTopics: Topic[] = [
  {
    id: '1',
    title: 'Hệ thống AI Chatbot cho Giáo dục',
    description: 'Phát triển chatbot AI để hỗ trợ sinh viên trong quá trình học tập, tích hợp với LMS và cung cấp tư vấn học tập thông minh.',
    objectives: 'Xây dựng hệ thống chatbot AI có khả năng trả lời câu hỏi của sinh viên, đưa ra lời khuyên học tập và hỗ trợ tương tác với hệ thống LMS.',
    requirements: 'Kiến thức về Python, Machine Learning, NLP, API Development, Database Management.',
    expectedOutcome: 'Ứng dụng chatbot hoạt động tốt với độ chính xác > 85% trong việc trả lời câu hỏi và tích hợp thành công với LMS.',
    supervisor: 'TS. Nguyễn Văn A',
    company: 'TechEdu Vietnam',
    status: 'in-progress',
    priority: 'high',
    category: 'Trí tuệ nhân tạo',
    tags: ['AI', 'Chatbot', 'Education', 'NLP'],
    createdAt: '2024-01-15',
    updatedAt: '2024-01-20',
    progress: 65,
    members: 3,
    maxMembers: 4,
    deadline: '2024-06-15',
    estimatedDuration: '6 tháng',
    difficulty: 'hard',
    skills: ['Python', 'Machine Learning', 'NLP', 'API Development']
  },
  {
    id: '2',
    title: 'Ứng dụng Quản lý Tài chính Cá nhân',
    description: 'Xây dựng ứng dụng mobile giúp người dùng quản lý chi tiêu, lập kế hoạch tài chính và đầu tư thông minh.',
    objectives: 'Tạo ra một ứng dụng mobile thân thiện với người dùng để theo dõi thu chi, phân tích tài chính và đưa ra các đề xuất đầu tư.',
    requirements: 'Kiến thức về React Native, Node.js, MongoDB, API Integration, UI/UX Design.',
    expectedOutcome: 'Ứng dụng mobile hoàn chỉnh với các tính năng quản lý tài chính cơ bản và nâng cao.',
    supervisor: 'ThS. Trần Thị B',
    status: 'pending_approval',
    priority: 'medium',
    category: 'Ứng dụng Mobile',
    tags: ['Mobile', 'Finance', 'React Native'],
    createdAt: '2024-01-10',
    updatedAt: '2024-01-18',
    progress: 0,
    members: 0,
    maxMembers: 3,
    deadline: '2024-05-30',
    estimatedDuration: '5 tháng',
    difficulty: 'medium',
    skills: ['React Native', 'Node.js', 'MongoDB', 'UI/UX']
  }
];

const statusConfig = {
  'draft': { label: 'Bản nháp', color: 'bg-gray-100 text-gray-800', icon: FileText },
  'pending_approval': { label: 'Chờ duyệt', color: 'bg-blue-100 text-blue-800', icon: Clock },
  'approved': { label: 'Đã duyệt', color: 'bg-green-100 text-green-800', icon: CheckCircle },
  'in-progress': { label: 'Đang thực hiện', color: 'bg-yellow-100 text-yellow-800', icon: Clock },
  'completed': { label: 'Hoàn thành', color: 'bg-purple-100 text-purple-800', icon: CheckCircle },
  'rejected': { label: 'Từ chối', color: 'bg-red-100 text-red-800', icon: XCircle }
};

const priorityConfig = {
  'low': { label: 'Thấp', color: 'bg-green-100 text-green-800' },
  'medium': { label: 'Trung bình', color: 'bg-yellow-100 text-yellow-800' },
  'high': { label: 'Cao', color: 'bg-red-100 text-red-800' }
};

const difficultyConfig = {
  'easy': { label: 'Dễ', color: 'bg-green-100 text-green-800' },
  'medium': { label: 'Trung bình', color: 'bg-yellow-100 text-yellow-800' },
  'hard': { label: 'Khó', color: 'bg-red-100 text-red-800' }
};

interface MyTopicsProps {
  userRole: 'student' | 'teacher' | 'admin' | 'company';
}

export function MyTopics({ userRole }: MyTopicsProps) {
  const [topics, setTopics] = useState<Topic[]>(mockTopics);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [isCreateTopicOpen, setIsCreateTopicOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const { user } = useAuth();

  // Form states for creating/editing topic
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    objectives: '',
    requirements: '',
    expectedOutcome: '',
    category: '',
    priority: 'medium' as 'low' | 'medium' | 'high',
    difficulty: 'medium' as 'easy' | 'medium' | 'hard',
    maxMembers: 3,
    estimatedDuration: '',
    deadline: undefined as Date | undefined,
    tags: '',
    skills: '',
    company: ''
  });

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('vi-VN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // For students, limit to only one selected topic
  const userSelectedTopics = userRole === 'student' ? 
    topics.filter(topic => topic.status !== 'draft' && topic.status !== 'rejected') : 
    topics;

  const filteredTopics = userSelectedTopics.filter(topic => {
    const matchesSearch = topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         topic.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         topic.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || topic.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      objectives: '',
      requirements: '',
      expectedOutcome: '',
      category: '',
      priority: 'medium',
      difficulty: 'medium',
      maxMembers: 3,
      estimatedDuration: '',
      deadline: undefined,
      tags: '',
      skills: '',
      company: ''
    });
  };

  const handleCreateTopic = () => {
    setIsEditMode(false);
    resetForm();
    setIsCreateTopicOpen(true);
  };

  const handleEditTopic = (topic: Topic) => {
    if (topic.status === 'pending_approval') {
      toast.error('Không thể chỉnh sửa đề tài đang chờ duyệt');
      return;
    }
    
    setIsEditMode(true);
    setFormData({
      title: topic.title,
      description: topic.description,
      objectives: topic.objectives,
      requirements: topic.requirements,
      expectedOutcome: topic.expectedOutcome,
      category: topic.category,
      priority: topic.priority,
      difficulty: topic.difficulty,
      maxMembers: topic.maxMembers,
      estimatedDuration: topic.estimatedDuration,
      deadline: topic.deadline ? new Date(topic.deadline) : undefined,
      tags: topic.tags.join(', '),
      skills: topic.skills.join(', '),
      company: topic.company || ''
    });
    setSelectedTopic(topic);
    setIsCreateTopicOpen(true);
  };

  const handleSubmitTopic = () => {
    if (!formData.title || !formData.description || !formData.objectives) {
      toast.error('Vui lòng điền đầy đủ thông tin bắt buộc');
      return;
    }

    const newTopic: Topic = {
      id: isEditMode ? selectedTopic!.id : Date.now().toString(),
      title: formData.title,
      description: formData.description,
      objectives: formData.objectives,
      requirements: formData.requirements,
      expectedOutcome: formData.expectedOutcome,
      supervisor: userRole === 'teacher' ? (user?.name || 'Giảng viên') : 'Chờ phân công',
      company: formData.company,
      status: isEditMode ? 'pending_approval' : 'pending_approval',
      priority: formData.priority,
      category: formData.category,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      createdAt: isEditMode ? selectedTopic!.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      progress: isEditMode ? selectedTopic!.progress : 0,
      members: isEditMode ? selectedTopic!.members : 0,
      maxMembers: formData.maxMembers,
      deadline: formData.deadline?.toISOString(),
      estimatedDuration: formData.estimatedDuration,
      difficulty: formData.difficulty,
      skills: formData.skills.split(',').map(skill => skill.trim()).filter(skill => skill)
    };

    if (isEditMode) {
      setTopics(prev => prev.map(topic => 
        topic.id === selectedTopic!.id ? newTopic : topic
      ));
      toast.success('Đã gửi yêu cầu chỉnh sửa đề tài, chờ duyệt');
    } else {
      setTopics(prev => [...prev, newTopic]);
      toast.success('Đã tạo đề tài mới, chờ duyệt');
    }

    setIsCreateTopicOpen(false);
    resetForm();
    setSelectedTopic(null);
  };

  const handleViewTopic = (topic: Topic) => {
    setSelectedTopic(topic);
  };

  const handleDeleteTopic = (topicId: string) => {
    if (userRole === 'student') {
      toast.error('Sinh viên không thể xóa đề tài đã chọn');
      return;
    }
    
    const topic = topics.find(t => t.id === topicId);
    if (topic && topic.status === 'pending_approval') {
      toast.error('Không thể xóa đề tài đang chờ duyệt');
      return;
    }
    
    setTopics(prev => prev.filter(topic => topic.id !== topicId));
    toast.success('Đã gửi yêu cầu xóa đề tài, chờ duyệt');
  };

  const getActionButtons = (topic: Topic) => {
    switch (userRole) {
      case 'student':
        return (
          <Button variant="outline" size="sm" onClick={() => handleViewTopic(topic)}>
            <Eye className="size-4 mr-2" />
            Xem chi tiết
          </Button>
        );
      
      case 'teacher':
      case 'company':
        return (
          <>
            <Button variant="outline" size="sm" onClick={() => handleViewTopic(topic)}>
              <Eye className="size-4 mr-2" />
              Xem chi tiết
            </Button>
            <Button 
              size="sm" 
              onClick={() => handleEditTopic(topic)}
              disabled={topic.status === 'pending_approval'}
            >
              <Edit className="size-4 mr-2" />
              Chỉnh sửa
            </Button>
          </>
        );
      
      default:
        return (
          <Button variant="outline" size="sm" onClick={() => handleViewTopic(topic)}>
            <Eye className="size-4 mr-2" />
            Xem chi tiết
          </Button>
        );
    }
  };

  const getRoleBasedTitle = () => {
    switch (userRole) {
      case 'student':
        return 'Đề tài của tôi';
      case 'teacher':
        return 'Đề tài hướng dẫn';
      case 'company':
        return 'Đề tài đăng ký';
      default:
        return 'Đề tài của tôi';
    }
  };

  const canCreateTopic = userRole === 'teacher' || userRole === 'company';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{getRoleBasedTitle()}</h1>
          <p className="text-muted-foreground mt-1">
            {userRole === 'student' && 'Quản lý các đề tài bạn đã đăng ký'}
            {userRole === 'teacher' && 'Quản lý các đề tài bạn hướng dẫn'}
            {userRole === 'company' && 'Quản lý các đề tài do công ty đăng ký'}
          </p>
        </div>
        {canCreateTopic && (
          <Button onClick={handleCreateTopic}>
            <Plus className="size-4 mr-2" />
            Tạo đề tài mới
          </Button>
        )}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  placeholder="Tìm kiếm đề tài..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Trạng thái" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả</SelectItem>
                  <SelectItem value="draft">Bản nháp</SelectItem>
                  <SelectItem value="pending_approval">Chờ duyệt</SelectItem>
                  <SelectItem value="approved">Đã duyệt</SelectItem>
                  <SelectItem value="in-progress">Đang thực hiện</SelectItem>
                  <SelectItem value="completed">Hoàn thành</SelectItem>
                  <SelectItem value="rejected">Từ chối</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <Filter className="size-4 mr-2" />
                Bộ lọc
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Topics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTopics.map((topic, index) => {
          const StatusIcon = statusConfig[topic.status].icon;
          
          return (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-md transition-all duration-200">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg line-clamp-2 mb-2">
                        {topic.title}
                      </CardTitle>
                      <div className="flex items-center gap-2 mb-3">
                        <Badge className={statusConfig[topic.status].color}>
                          <StatusIcon className="size-3 mr-1" />
                          {statusConfig[topic.status].label}
                        </Badge>
                        <Badge className={priorityConfig[topic.priority].color}>
                          {priorityConfig[topic.priority].label}
                        </Badge>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleViewTopic(topic)}>
                          <Eye className="size-4 mr-2" />
                          Xem chi tiết
                        </DropdownMenuItem>
                        {(userRole === 'teacher' || userRole === 'company') && (
                          <DropdownMenuItem 
                            onClick={() => handleEditTopic(topic)}
                            disabled={topic.status === 'pending_approval'}
                          >
                            <Edit className="size-4 mr-2" />
                            Chỉnh sửa
                          </DropdownMenuItem>
                        )}
                        {userRole === 'student' && (
                          <DropdownMenuItem disabled>
                            <AlertCircle className="size-4 mr-2" />
                            Không thể chỉnh sửa
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <CardDescription className="line-clamp-3">
                    {topic.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-4">
                    {/* Progress */}
                    {topic.status === 'in-progress' && (
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span>Tiến độ</span>
                          <span>{topic.progress}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full transition-all duration-300"
                            style={{ width: `${topic.progress}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Info */}
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <User className="size-4 mr-2" />
                        <span className="truncate">{topic.supervisor}</span>
                      </div>
                      {topic.company && (
                        <div className="flex items-center">
                          <Building2 className="size-4 mr-2" />
                          <span className="truncate">{topic.company}</span>
                        </div>
                      )}
                      <div className="flex items-center">
                        <Users className="size-4 mr-2" />
                        <span>{topic.members || 0}/{topic.maxMembers} thành viên</span>
                      </div>
                      {topic.deadline && (
                        <div className="flex items-center">
                          <Calendar className="size-4 mr-2" />
                          <span>Hạn: {new Date(topic.deadline).toLocaleDateString('vi-VN')}</span>
                        </div>
                      )}
                    </div>

                    {/* Difficulty */}
                    <div className="flex items-center justify-between">
                      <Badge className={difficultyConfig[topic.difficulty].color}>
                        {difficultyConfig[topic.difficulty].label}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{topic.estimatedDuration}</span>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {topic.tags.slice(0, 3).map((tag, tagIndex) => (
                        <Badge key={tagIndex} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {topic.tags.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{topic.tags.length - 3}
                        </Badge>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-2">
                      {getActionButtons(topic)}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredTopics.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="size-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">Không có đề tài nào</h3>
          <p className="text-muted-foreground mb-6">
            {searchQuery ? 'Không tìm thấy đề tài phù hợp với từ khóa tìm kiếm.' : 'Bạn chưa có đề tài nào.'}
          </p>
          {canCreateTopic && !searchQuery && (
            <Button onClick={handleCreateTopic}>
              <Plus className="size-4 mr-2" />
              Tạo đề tài đầu tiên
            </Button>
          )}
        </div>
      )}

      {/* Create/Edit Topic Dialog */}
      <Dialog open={isCreateTopicOpen} onOpenChange={setIsCreateTopicOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{isEditMode ? 'Chỉnh sửa đề tài' : 'Tạo đề tài mới'}</DialogTitle>
            <DialogDescription>
              {isEditMode ? 'Chỉnh sửa thông tin đề tài (cần duyệt lại)' : 'Điền thông tin chi tiết cho đề tài mới'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <Label>Tiêu đề đề tài *</Label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="Nhập tiêu đề đề tài..."
                />
              </div>
              
              <div>
                <Label>Danh mục</Label>
                <Select value={formData.category} onValueChange={(value) => setFormData({...formData, category: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Chọn danh mục..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ai">Trí tuệ nhân tạo</SelectItem>
                    <SelectItem value="mobile">Ứng dụng Mobile</SelectItem>
                    <SelectItem value="web">Ứng dụng Web</SelectItem>
                    <SelectItem value="iot">Internet of Things</SelectItem>
                    <SelectItem value="blockchain">Blockchain</SelectItem>
                    <SelectItem value="game">Game Development</SelectItem>
                    <SelectItem value="security">An ninh mạng</SelectItem>
                    <SelectItem value="data">Khoa học dữ liệu</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Độ ưu tiên</Label>
                <Select value={formData.priority} onValueChange={(value: 'low' | 'medium' | 'high') => setFormData({...formData, priority: value})}>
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
                <Label>Độ khó</Label>
                <Select value={formData.difficulty} onValueChange={(value: 'easy' | 'medium' | 'hard') => setFormData({...formData, difficulty: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="easy">Dễ</SelectItem>
                    <SelectItem value="medium">Trung bình</SelectItem>
                    <SelectItem value="hard">Khó</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Số thành viên tối đa</Label>
                <Input
                  type="number"
                  min="1"
                  max="6"
                  value={formData.maxMembers}
                  onChange={(e) => setFormData({...formData, maxMembers: parseInt(e.target.value) || 1})}
                />
              </div>

              <div>
                <Label>Thời gian dự kiến</Label>
                <Input
                  value={formData.estimatedDuration}
                  onChange={(e) => setFormData({...formData, estimatedDuration: e.target.value})}
                  placeholder="VD: 6 tháng, 1 học kỳ..."
                />
              </div>

              <div>
                <Label>Hạn hoàn thành</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.deadline ? formatDate(formData.deadline) : "Chọn ngày"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <CalendarComponent
                      mode="single"
                      selected={formData.deadline}
                      onSelect={(date) => setFormData({...formData, deadline: date})}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {userRole === 'company' && (
                <div>
                  <Label>Công ty</Label>
                  <Input
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                    placeholder="Tên công ty..."
                  />
                </div>
              )}
            </div>

            {/* Descriptions */}
            <div className="space-y-4">
              <div>
                <Label>Mô tả tổng quan *</Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Mô tả tổng quan về đề tài..."
                  rows={4}
                />
              </div>

              <div>
                <Label>Mục tiêu cụ thể *</Label>
                <Textarea
                  value={formData.objectives}
                  onChange={(e) => setFormData({...formData, objectives: e.target.value})}
                  placeholder="Những mục tiêu cụ thể cần đạt được..."
                  rows={3}
                />
              </div>

              <div>
                <Label>Yêu cầu kỹ thuật</Label>
                <Textarea
                  value={formData.requirements}
                  onChange={(e) => setFormData({...formData, requirements: e.target.value})}
                  placeholder="Các yêu cầu về kiến thức, kỹ năng..."
                  rows={3}
                />
              </div>

              <div>
                <Label>Kết quả mong đợi</Label>
                <Textarea
                  value={formData.expectedOutcome}
                  onChange={(e) => setFormData({...formData, expectedOutcome: e.target.value})}
                  placeholder="Kết quả và sản phẩm mong đợi..."
                  rows={3}
                />
              </div>
            </div>

            {/* Tags and Skills */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Tags (cách nhau bằng dấu phẩy)</Label>
                <Input
                  value={formData.tags}
                  onChange={(e) => setFormData({...formData, tags: e.target.value})}
                  placeholder="VD: React, Node.js, MongoDB"
                />
              </div>

              <div>
                <Label>Kỹ năng yêu cầu (cách nhau bằng dấu phẩy)</Label>
                <Input
                  value={formData.skills}
                  onChange={(e) => setFormData({...formData, skills: e.target.value})}
                  placeholder="VD: JavaScript, Python, Database"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsCreateTopicOpen(false)}>
                <X className="size-4 mr-2" />
                Hủy
              </Button>
              <Button onClick={handleSubmitTopic}>
                <Send className="size-4 mr-2" />
                {isEditMode ? 'Cập nhật đề tài' : 'Tạo đề tài'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Topic Detail Dialog */}
      {selectedTopic && !isCreateTopicOpen && (
        <Dialog open={!!selectedTopic} onOpenChange={() => setSelectedTopic(null)}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <DialogTitle className="text-xl">{selectedTopic.title}</DialogTitle>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge className={statusConfig[selectedTopic.status].color}>
                      {statusConfig[selectedTopic.status].label}
                    </Badge>
                    <Badge className={priorityConfig[selectedTopic.priority].color}>
                      {priorityConfig[selectedTopic.priority].label}
                    </Badge>
                    <Badge className={difficultyConfig[selectedTopic.difficulty].color}>
                      {difficultyConfig[selectedTopic.difficulty].label}
                    </Badge>
                  </div>
                </div>
                {(userRole === 'teacher' || userRole === 'company') && (
                  <Button size="sm" onClick={() => handleEditTopic(selectedTopic)} disabled={selectedTopic.status === 'pending_approval'}>
                    <Edit className="size-4 mr-2" />
                    Chỉnh sửa
                  </Button>
                )}
              </div>
            </DialogHeader>

            <div className="space-y-6">
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center mb-2">
                    <User className="size-4 mr-2 text-muted-foreground" />
                    <Label>Giảng viên hướng dẫn</Label>
                  </div>
                  <p className="font-medium">{selectedTopic.supervisor}</p>
                </div>

                {selectedTopic.company && (
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center mb-2">
                      <Building2 className="size-4 mr-2 text-muted-foreground" />
                      <Label>Công ty</Label>
                    </div>
                    <p className="font-medium">{selectedTopic.company}</p>
                  </div>
                )}

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center mb-2">
                    <Users className="size-4 mr-2 text-muted-foreground" />
                    <Label>Thành viên</Label>
                  </div>
                  <p className="font-medium">{selectedTopic.members || 0}/{selectedTopic.maxMembers}</p>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center mb-2">
                    <Clock className="size-4 mr-2 text-muted-foreground" />
                    <Label>Thời gian dự kiến</Label>
                  </div>
                  <p className="font-medium">{selectedTopic.estimatedDuration}</p>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center mb-2">
                    <BookOpen className="size-4 mr-2 text-muted-foreground" />
                    <Label>Danh mục</Label>
                  </div>
                  <p className="font-medium">{selectedTopic.category}</p>
                </div>

                {selectedTopic.deadline && (
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center mb-2">
                      <Calendar className="size-4 mr-2 text-muted-foreground" />
                      <Label>Hạn hoàn thành</Label>
                    </div>
                    <p className="font-medium">{new Date(selectedTopic.deadline).toLocaleDateString('vi-VN')}</p>
                  </div>
                )}
              </div>

              {/* Progress */}
              {selectedTopic.status === 'in-progress' && (
                <div className="p-4 border rounded-lg">
                  <Label className="mb-3 block">Tiến độ thực hiện</Label>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm">Hoàn thành</span>
                    <span className="text-sm font-medium">{selectedTopic.progress}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-3">
                    <div 
                      className="bg-primary h-3 rounded-full transition-all duration-300"
                      style={{ width: `${selectedTopic.progress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Descriptions */}
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <Label className="mb-2 block">Mô tả tổng quan</Label>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedTopic.description}
                  </p>
                </div>

                <div className="p-4 border rounded-lg">
                  <Label className="mb-2 block">Mục tiêu cụ thể</Label>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {selectedTopic.objectives}
                  </p>
                </div>

                {selectedTopic.requirements && (
                  <div className="p-4 border rounded-lg">
                    <Label className="mb-2 block">Yêu cầu kỹ thuật</Label>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {selectedTopic.requirements}
                    </p>
                  </div>
                )}

                {selectedTopic.expectedOutcome && (
                  <div className="p-4 border rounded-lg">
                    <Label className="mb-2 block">Kết quả mong đợi</Label>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {selectedTopic.expectedOutcome}
                    </p>
                  </div>
                )}
              </div>

              {/* Tags and Skills */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg">
                  <Label className="mb-3 block">Tags</Label>
                  <div className="flex flex-wrap gap-2">
                    {selectedTopic.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="p-4 border rounded-lg">
                  <Label className="mb-3 block">Kỹ năng yêu cầu</Label>
                  <div className="flex flex-wrap gap-2">
                    {selectedTopic.skills.map((skill, index) => (
                      <Badge key={index} variant="outline">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Metadata */}
              <div className="p-4 border rounded-lg bg-muted/50">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <Label>Ngày tạo</Label>
                    <p className="text-muted-foreground">
                      {new Date(selectedTopic.createdAt).toLocaleDateString('vi-VN')}
                    </p>
                  </div>
                  <div>
                    <Label>Cập nhật lần cuối</Label>
                    <p className="text-muted-foreground">
                      {new Date(selectedTopic.updatedAt).toLocaleDateString('vi-VN')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end">
                <Button onClick={() => setSelectedTopic(null)}>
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
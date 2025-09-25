import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Filter, 
  Heart, 
  Star, 
  Clock, 
  Users, 
  Building, 
  Calendar, 
  CheckCircle,
  Eye,
  AlertTriangle,
  BookOpen,
  Tag,
  Zap,
  TrendingUp,
  Award,
  MapPin,
  User
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { toast } from "sonner@2.0.3";

interface Topic {
  id: string;
  title: string;
  description: string;
  supervisor: {
    name: string;
    avatar?: string;
    department: string;
    rating: number;
    topicsSupervised: number;
  };
  company?: {
    name: string;
    logo?: string;
    website?: string;
  };
  status: 'available' | 'limited' | 'full';
  maxStudents: number;
  currentStudents: number;
  technologies: string[];
  requirements: string[];
  benefits: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  type: 'academic' | 'industry';
  deadline: string;
  duration: string;
  isHot?: boolean;
  isFavorite?: boolean;
  views: number;
  registrations: number;
  category: string;
  keywords: string[];
}

const mockTopics: Topic[] = [
  {
    id: '1',
    title: 'Hệ thống AI Chatbot thông minh cho giáo dục',
    description: 'Phát triển chatbot AI sử dụng GPT và machine learning để hỗ trợ sinh viên học tập, trả lời câu hỏi và cung cấp lời khuyên học tập cá nhân hóa.',
    supervisor: {
      name: 'TS. Nguyễn Văn Minh',
      avatar: '',
      department: 'Khoa Công nghệ Thông tin',
      rating: 4.8,
      topicsSupervised: 12
    },
    status: 'available',
    maxStudents: 3,
    currentStudents: 1,
    technologies: ['Python', 'TensorFlow', 'OpenAI API', 'React', 'FastAPI'],
    requirements: ['Machine Learning cơ bản', 'Python', 'Web Development'],
    benefits: ['Chứng chỉ AI/ML', 'Thực tập tại công ty partner', 'Portfolio mạnh'],
    difficulty: 'advanced',
    type: 'academic',
    deadline: '2024-02-20',
    duration: '6 tháng',
    isHot: true,
    views: 245,
    registrations: 8,
    category: 'Trí tuệ nhân tạo',
    keywords: ['AI', 'Chatbot', 'NLP', 'Machine Learning', 'Education Tech']
  },
  {
    id: '2',
    title: 'Ứng dụng Fintech quản lý tài chính cá nhân',
    description: 'Xây dựng ứng dụng mobile hoàn chỉnh giúp người dùng quản lý thu chi, đầu tư và lập kế hoạch tài chính với AI advisor.',
    supervisor: {
      name: 'ThS. Trần Thị Hương',
      avatar: '',
      department: 'Khoa Công nghệ Thông tin',
      rating: 4.6,
      topicsSupervised: 8
    },
    company: {
      name: 'VietFintech Solutions',
      website: 'https://vietfintech.com'
    },
    status: 'limited',
    maxStudents: 2,
    currentStudents: 1,
    technologies: ['React Native', 'Node.js', 'MongoDB', 'Firebase', 'Chart.js'],
    requirements: ['Mobile Development', 'UI/UX Design', 'RESTful API'],
    benefits: ['Lương thực tập 5tr/tháng', 'Cơ hội full-time', 'Mentor 1-on-1'],
    difficulty: 'intermediate',
    type: 'industry',
    deadline: '2024-02-15',
    duration: '4 tháng',
    isHot: true,
    views: 189,
    registrations: 12,
    category: 'Ứng dụng Mobile',
    keywords: ['Fintech', 'Mobile App', 'Personal Finance', 'Investment']
  },
  {
    id: '3',
    title: 'Hệ thống IoT Smart City giám sát môi trường',
    description: 'Thiết kế và triển khai hệ thống IoT để theo dõi chất lượng không khí, noise và giao thông trong khu vực đô thị.',
    supervisor: {
      name: 'PGS.TS. Lê Quang Dũng',
      avatar: '',
      department: 'Khoa Công nghệ Thông tin',
      rating: 4.9,
      topicsSupervised: 15
    },
    status: 'available',
    maxStudents: 4,
    currentStudents: 2,
    technologies: ['Arduino', 'Raspberry Pi', 'MQTT', 'InfluxDB', 'Grafana'],
    requirements: ['IoT cơ bản', 'Embedded Systems', 'Data Visualization'],
    benefits: ['Nghiên cứu khoa học', 'Tham gia hội nghị quốc tế', 'Học bổng'],
    difficulty: 'advanced',
    type: 'academic',
    deadline: '2024-02-25',
    duration: '8 tháng',
    views: 156,
    registrations: 6,
    category: 'IoT & Smart Systems',
    keywords: ['IoT', 'Smart City', 'Environmental Monitoring', 'Sensors']
  },
  {
    id: '4',
    title: 'E-commerce Platform với AI Recommendation',
    description: 'Phát triển nền tảng thương mại điện tử với hệ thống gợi ý sản phẩm thông minh và chatbot hỗ trợ khách hàng.',
    supervisor: {
      name: 'TS. Phạm Minh Tuấn',
      avatar: '',
      department: 'Khoa Công nghệ Thông tin',
      rating: 4.5,
      topicsSupervised: 10
    },
    company: {
      name: 'TechCommerce Vietnam',
      website: 'https://techcommerce.vn'
    },
    status: 'available',
    maxStudents: 3,
    currentStudents: 0,
    technologies: ['Next.js', 'Django', 'PostgreSQL', 'Redis', 'Docker'],
    requirements: ['Full-stack Development', 'Database Design', 'System Architecture'],
    benefits: ['Remote work friendly', 'Tech stack hiện đại', 'Mentorship chuyên sâu'],
    difficulty: 'intermediate',
    type: 'industry',
    deadline: '2024-02-18',
    duration: '5 tháng',
    views: 134,
    registrations: 4,
    category: 'Web Development',
    keywords: ['E-commerce', 'AI Recommendation', 'Full-stack', 'Microservices']
  },
  {
    id: '5',
    title: 'Game Development với Unity và VR',
    description: 'Tạo game giáo dục VR để dạy lịch sử Việt Nam, sử dụng Unity 3D và công nghệ thực tế ảo.',
    supervisor: {
      name: 'ThS. Nguyễn Thị Mai',
      avatar: '',
      department: 'Khoa Công nghệ Thông tin',
      rating: 4.4,
      topicsSupervised: 6
    },
    status: 'available',
    maxStudents: 2,
    currentStudents: 0,
    technologies: ['Unity 3D', 'C#', 'Oculus SDK', 'Blender', '3D Modeling'],
    requirements: ['Game Development', '3D Graphics', 'C# Programming'],
    benefits: ['Portfolio game development', 'VR/AR experience', 'Creative freedom'],
    difficulty: 'intermediate',
    type: 'academic',
    deadline: '2024-02-22',
    duration: '6 tháng',
    views: 98,
    registrations: 3,
    category: 'Game Development',
    keywords: ['Unity', 'VR', 'Game Design', 'Education', '3D']
  }
];

const difficultyConfig = {
  beginner: { label: 'Cơ bản', color: 'bg-green-100 text-green-800', icon: '⭐' },
  intermediate: { label: 'Trung bình', color: 'bg-yellow-100 text-yellow-800', icon: '⭐⭐' },
  advanced: { label: 'Nâng cao', color: 'bg-red-100 text-red-800', icon: '⭐⭐⭐' }
};

const statusConfig = {
  available: { label: 'Còn slot', color: 'bg-green-100 text-green-800' },
  limited: { label: 'Sắp đầy', color: 'bg-yellow-100 text-yellow-800' },
  full: { label: 'Đã đầy', color: 'bg-red-100 text-red-800' }
};

export function TopicRegistration() {
  const [topics, setTopics] = useState<Topic[]>(mockTopics);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterDifficulty, setFilterDifficulty] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('hot');
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [favoriteTopics, setFavoriteTopics] = useState<Set<string>>(new Set());
  const [hasRegistered, setHasRegistered] = useState<boolean>(false);
  const [registeredTopicId, setRegisteredTopicId] = useState<string | null>(null);

  const categories = [...new Set(topics.map(topic => topic.category))];

  const filteredTopics = topics.filter(topic => {
    const matchesSearch = 
      topic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      topic.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      topic.keywords.some(keyword => keyword.toLowerCase().includes(searchTerm.toLowerCase())) ||
      topic.supervisor.name.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = filterCategory === 'all' || topic.category === filterCategory;
    const matchesDifficulty = filterDifficulty === 'all' || topic.difficulty === filterDifficulty;
    const matchesType = filterType === 'all' || topic.type === filterType;

    return matchesSearch && matchesCategory && matchesDifficulty && matchesType;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'hot':
        return (b.isHot ? 1 : 0) - (a.isHot ? 1 : 0) || b.views - a.views;
      case 'deadline':
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      case 'difficulty':
        const diffOrder = { 'beginner': 1, 'intermediate': 2, 'advanced': 3 };
        return diffOrder[a.difficulty] - diffOrder[b.difficulty];
      case 'availability':
        return (a.maxStudents - a.currentStudents) - (b.maxStudents - b.currentStudents);
      default:
        return 0;
    }
  });

  const toggleFavorite = (topicId: string) => {
    setFavoriteTopics(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(topicId)) {
        newFavorites.delete(topicId);
        toast.success("Đã bỏ yêu thích");
      } else {
        newFavorites.add(topicId);
        toast.success("Đã thêm vào yêu thích");
      }
      return newFavorites;
    });
  };

  const handleRegister = (topic: Topic) => {
    if (hasRegistered) {
      toast.error("Bạn đã đăng ký một đề tài rồi, không thể đăng ký thêm");
      return;
    }

    if (topic.status === 'full') {
      toast.error("Đề tài đã đầy, không thể đăng ký");
      return;
    }

    setTopics(prev => prev.map(t => 
      t.id === topic.id 
        ? { ...t, currentStudents: t.currentStudents + 1, registrations: t.registrations + 1 }
        : t
    ));
    
    setHasRegistered(true);
    setRegisteredTopicId(topic.id);
    toast.success(`Đã đăng ký thành công đề tài: ${topic.title}. Bạn không thể đăng ký đề tài khác.`);
    setSelectedTopic(null);
  };

  const TopicCard = ({ topic }: { topic: Topic }) => {
    const isFavorite = favoriteTopics.has(topic.id);
    const availableSlots = topic.maxStudents - topic.currentStudents;
    const progress = (topic.currentStudents / topic.maxStudents) * 100;

    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        whileHover={{ y: -4 }}
        className="group cursor-pointer"
        onClick={() => setSelectedTopic(topic)}
      >
        <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-gray-50/50">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                {topic.isHot && (
                  <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
                    <Zap className="size-3 mr-1" />
                    HOT
                  </Badge>
                )}
                <Badge className={statusConfig[topic.status].color}>
                  {statusConfig[topic.status].label}
                </Badge>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(topic.id);
                }}
                className="p-1 hover:bg-red-50"
              >
                <Heart 
                  className={`size-4 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} 
                />
              </Button>
            </div>

            <CardTitle className="text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
              {topic.title}
            </CardTitle>

            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Avatar className="size-6">
                  <AvatarImage src={topic.supervisor.avatar} />
                  <AvatarFallback className="text-xs">
                    {topic.supervisor.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{topic.supervisor.name}</p>
                  <div className="flex items-center gap-1">
                    <Star className="size-3 text-yellow-500 fill-yellow-500" />
                    <span className="text-xs text-muted-foreground">
                      {topic.supervisor.rating} • {topic.supervisor.topicsSupervised} đề tài
                    </span>
                  </div>
                </div>
              </div>

              {topic.company && (
                <div className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg">
                  <Building className="size-4 text-blue-600" />
                  <div>
                    <p className="text-sm font-medium text-blue-900">{topic.company.name}</p>
                    <p className="text-xs text-blue-600">Doanh nghiệp</p>
                  </div>
                </div>
              )}
            </div>
          </CardHeader>

          <CardContent className="pt-0 space-y-4">
            <CardDescription className="line-clamp-3">
              {topic.description}
            </CardDescription>

            {/* Progress Bar */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Đăng ký</span>
                <span className="font-medium">
                  {topic.currentStudents}/{topic.maxStudents}
                </span>
              </div>
              <Progress value={progress} className="h-2" />
              <p className="text-xs text-muted-foreground">
                Còn {availableSlots} chỗ trống
              </p>
            </div>

            {/* Technologies */}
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

            {/* Metadata */}
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <Calendar className="size-3" />
                  <span>{new Date(topic.deadline).toLocaleDateString('vi-VN')}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="size-3" />
                  <span>{topic.views}</span>
                </div>
              </div>
              <Badge className={difficultyConfig[topic.difficulty].color}>
                {difficultyConfig[topic.difficulty].icon} {difficultyConfig[topic.difficulty].label}
              </Badge>
            </div>

            {/* Benefits */}
            {topic.benefits.length > 0 && (
              <div className="p-2 bg-green-50 rounded-lg">
                <div className="flex items-center gap-1 mb-1">
                  <Award className="size-3 text-green-600" />
                  <span className="text-xs font-medium text-green-900">Lợi ích:</span>
                </div>
                <p className="text-xs text-green-800 line-clamp-2">
                  {topic.benefits.slice(0, 2).join(' • ')}
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-2 pt-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1"
                onClick={(e) => e.stopPropagation()}
              >
                <Eye className="size-3 mr-2" />
                Xem chi tiết
              </Button>
              <Button 
                size="sm" 
                disabled={topic.status === 'full' || hasRegistered}
                onClick={(e) => {
                  e.stopPropagation();
                  handleRegister(topic);
                }}
                className="flex-1"
              >
                {topic.status === 'full' ? 'Đã đầy' : 
                 hasRegistered ? (registeredTopicId === topic.id ? 'Đã đăng ký' : 'Không thể đăng ký') : 
                 'Đăng ký'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
          Đăng ký đề tài tốt nghiệp
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Khám phá và đăng ký các đề tài tốt nghiệp đa dạng từ học thuật đến doanh nghiệp.
          Tìm đề tài phù hợp với sở thích và năng lực của bạn.
        </p>
        {hasRegistered && (
          <div className="bg-green-100 border border-green-200 rounded-lg p-3 max-w-md mx-auto">
            <p className="text-green-800 text-sm font-medium">
              ✅ Bạn đã đăng ký thành công một đề tài. Mỗi sinh viên chỉ được đăng ký một đề tài duy nhất.
            </p>
          </div>
        )}
        <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <TrendingUp className="size-4" />
            <span>{topics.length} đề tài available</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="size-4" />
            <span>{topics.reduce((sum, t) => sum + (t.maxStudents - t.currentStudents), 0)} slot trống</span>
          </div>
          <div className="flex items-center gap-1">
            <Building className="size-4" />
            <span>{topics.filter(t => t.type === 'industry').length} đề tài doanh nghiệp</span>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
          <CardContent className="p-4 text-center">
            <BookOpen className="size-8 mx-auto mb-2 opacity-80" />
            <div className="text-2xl font-bold">{topics.filter(t => t.type === 'academic').length}</div>
            <div className="text-sm opacity-80">Học thuật</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
          <CardContent className="p-4 text-center">
            <Building className="size-8 mx-auto mb-2 opacity-80" />
            <div className="text-2xl font-bold">{topics.filter(t => t.type === 'industry').length}</div>
            <div className="text-sm opacity-80">Doanh nghiệp</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0">
          <CardContent className="p-4 text-center">
            <Zap className="size-8 mx-auto mb-2 opacity-80" />
            <div className="text-2xl font-bold">{topics.filter(t => t.isHot).length}</div>
            <div className="text-sm opacity-80">Đề tài HOT</div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
          <CardContent className="p-4 text-center">
            <Heart className="size-8 mx-auto mb-2 opacity-80" />
            <div className="text-2xl font-bold">{favoriteTopics.size}</div>
            <div className="text-sm opacity-80">Yêu thích</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="bg-gradient-to-r from-gray-50 to-white border-0 shadow-md">
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            <div className="relative lg:col-span-2">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm đề tài, công nghệ, giảng viên..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-0 bg-white shadow-sm"
              />
            </div>

            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="border-0 bg-white shadow-sm">
                <SelectValue placeholder="Lĩnh vực" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả lĩnh vực</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={filterDifficulty} onValueChange={setFilterDifficulty}>
              <SelectTrigger className="border-0 bg-white shadow-sm">
                <SelectValue placeholder="Độ khó" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả độ khó</SelectItem>
                <SelectItem value="beginner">Cơ bản</SelectItem>
                <SelectItem value="intermediate">Trung bình</SelectItem>
                <SelectItem value="advanced">Nâng cao</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="border-0 bg-white shadow-sm">
                <SelectValue placeholder="Loại đề tài" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả</SelectItem>
                <SelectItem value="academic">Học thuật</SelectItem>
                <SelectItem value="industry">Doanh nghiệp</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="border-0 bg-white shadow-sm">
                <SelectValue placeholder="Sắp xếp" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="hot">Phổ biến nhất</SelectItem>
                <SelectItem value="deadline">Hạn đăng ký</SelectItem>
                <SelectItem value="difficulty">Độ khó</SelectItem>
                <SelectItem value="availability">Còn trống</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">
          Tìm thấy <span className="font-semibold text-foreground">{filteredTopics.length}</span> đề tài phù hợp
        </p>
        <div className="flex items-center gap-2">
          <Badge variant="secondary">
            {favoriteTopics.size} yêu thích
          </Badge>
        </div>
      </div>

      {/* Topics Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {filteredTopics.map((topic) => (
            <TopicCard key={topic.id} topic={topic} />
          ))}
        </AnimatePresence>
      </div>

      {/* Empty State */}
      {filteredTopics.length === 0 && (
        <div className="text-center py-12">
          <Search className="size-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">Không tìm thấy đề tài phù hợp</h3>
          <p className="text-muted-foreground mb-6">
            Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm để tìm thêm đề tài
          </p>
          <Button variant="outline" onClick={() => {
            setSearchTerm('');
            setFilterCategory('all');
            setFilterDifficulty('all');
            setFilterType('all');
          }}>
            Xóa bộ lọc
          </Button>
        </div>
      )}

      {/* Topic Detail Modal */}
      <Dialog open={!!selectedTopic} onOpenChange={() => setSelectedTopic(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedTopic && (
            <>
              <DialogHeader>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <DialogTitle className="text-2xl mb-2">{selectedTopic.title}</DialogTitle>
                    <div className="flex items-center gap-2 mb-3">
                      {selectedTopic.isHot && (
                        <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
                          <Zap className="size-3 mr-1" />
                          HOT
                        </Badge>
                      )}
                      <Badge className={statusConfig[selectedTopic.status].color}>
                        {statusConfig[selectedTopic.status].label}
                      </Badge>
                      <Badge className={difficultyConfig[selectedTopic.difficulty].color}>
                        {difficultyConfig[selectedTopic.difficulty].label}
                      </Badge>
                      {selectedTopic.type === 'industry' && (
                        <Badge variant="outline">
                          <Building className="size-3 mr-1" />
                          Doanh nghiệp
                        </Badge>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleFavorite(selectedTopic.id)}
                  >
                    <Heart 
                      className={`size-5 ${favoriteTopics.has(selectedTopic.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} 
                    />
                  </Button>
                </div>
                <DialogDescription className="text-base">
                  {selectedTopic.description}
                </DialogDescription>
              </DialogHeader>

              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Tổng quan</TabsTrigger>
                  <TabsTrigger value="requirements">Yêu cầu</TabsTrigger>
                  <TabsTrigger value="supervisor">Giảng viên</TabsTrigger>
                  <TabsTrigger value="benefits">Lợi ích</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Thông tin cơ bản</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Số lượng sinh viên:</span>
                          <span className="font-medium">
                            {selectedTopic.currentStudents}/{selectedTopic.maxStudents}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Thời gian thực hiện:</span>
                          <span className="font-medium">{selectedTopic.duration}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Hạn đăng ký:</span>
                          <span className="font-medium">
                            {new Date(selectedTopic.deadline).toLocaleDateString('vi-VN')}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Lượt xem:</span>
                          <span className="font-medium">{selectedTopic.views}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Lượt đăng ký:</span>
                          <span className="font-medium">{selectedTopic.registrations}</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Tiến độ đăng ký</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <Progress value={(selectedTopic.currentStudents / selectedTopic.maxStudents) * 100} />
                          <div className="text-center">
                            <span className="text-2xl font-bold">
                              {selectedTopic.maxStudents - selectedTopic.currentStudents}
                            </span>
                            <p className="text-muted-foreground">chỗ trống còn lại</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Công nghệ sử dụng</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {selectedTopic.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-sm">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="requirements" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Yêu cầu kiến thức</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {selectedTopic.requirements.map((req, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <CheckCircle className="size-4 text-green-600" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Từ khóa</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {selectedTopic.keywords.map((keyword) => (
                          <Badge key={keyword} variant="outline">
                            <Tag className="size-3 mr-1" />
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="supervisor" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Thông tin giảng viên hướng dẫn</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-start gap-4">
                        <Avatar className="size-16">
                          <AvatarImage src={selectedTopic.supervisor.avatar} />
                          <AvatarFallback className="text-lg">
                            {selectedTopic.supervisor.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <h4 className="text-xl font-semibold">{selectedTopic.supervisor.name}</h4>
                          <p className="text-muted-foreground mb-3">{selectedTopic.supervisor.department}</p>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-2">
                              <Star className="size-4 text-yellow-500 fill-yellow-500" />
                              <span className="font-medium">{selectedTopic.supervisor.rating}/5.0</span>
                              <span className="text-muted-foreground">đánh giá</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <BookOpen className="size-4 text-blue-600" />
                              <span className="font-medium">{selectedTopic.supervisor.topicsSupervised}</span>
                              <span className="text-muted-foreground">đề tài đã hướng dẫn</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {selectedTopic.company && (
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">Thông tin doanh nghiệp</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center gap-4">
                          <div className="size-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Building className="size-6 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">{selectedTopic.company.name}</h4>
                            {selectedTopic.company.website && (
                              <a 
                                href={selectedTopic.company.website} 
                                className="text-blue-600 hover:underline text-sm"
                                target="_blank" 
                                rel="noopener noreferrer"
                              >
                                {selectedTopic.company.website}
                              </a>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>

                <TabsContent value="benefits" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Lợi ích khi tham gia</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {selectedTopic.benefits.map((benefit, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <Award className="size-5 text-green-600 mt-0.5" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>

              <Separator />

              <div className="flex items-center justify-between pt-4">
                <div className="text-sm text-muted-foreground">
                  <AlertTriangle className="size-4 inline mr-1" />
                  Hạn đăng ký: {new Date(selectedTopic.deadline).toLocaleDateString('vi-VN')}
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline"
                    onClick={() => toggleFavorite(selectedTopic.id)}
                  >
                    <Heart className={`size-4 mr-2 ${favoriteTopics.has(selectedTopic.id) ? 'fill-red-500 text-red-500' : ''}`} />
                    {favoriteTopics.has(selectedTopic.id) ? 'Bỏ yêu thích' : 'Yêu thích'}
                  </Button>
                  <Button 
                    onClick={() => handleRegister(selectedTopic)}
                    disabled={selectedTopic.status === 'full'}
                    className="min-w-[120px]"
                  >
                    {selectedTopic.status === 'full' ? 'Đã đầy' : 'Đăng ký ngay'}
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Eye, 
  FileText, 
  User, 
  Building2, 
  Calendar,
  MessageSquare,
  Send,
  AlertTriangle,
  Filter,
  Search,
  Download,
  Star,
  Tag
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';
import { Label } from './ui/label';
import { toast } from "sonner@2.0.3";

interface PendingTopic {
  id: string;
  title: string;
  description: string;
  objectives?: string;
  expectedOutcome?: string;
  submittedBy: string;
  submitterAvatar?: string;
  submitterRole: 'student' | 'teacher' | 'company';
  submitterEmail?: string;
  supervisor?: string;
  company?: string;
  category: string;
  tags: string[];
  requirements: string[];
  skills: string[];
  maxStudents: number;
  estimatedDuration: string;
  deadline?: string;
  submittedAt: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'under-review' | 'needs-revision';
  attachments?: string[];
  comments: {
    id: string;
    author: string;
    content: string;
    timestamp: string;
    type: 'comment' | 'revision-request' | 'approval-note';
  }[];
}

const mockPendingTopics: PendingTopic[] = [
  {
    id: '1',
    title: 'Hệ thống AI Phân tích Cảm xúc từ Text',
    description: 'Xây dựng hệ thống AI để phân tích cảm xúc từ văn bản sử dụng Natural Language Processing, áp dụng cho phân tích phản hồi khách hàng và mạng xã hội. Hệ thống sẽ có thể phân loại các cảm xúc cơ bản như tích cực, tiêu cực, trung tính và các cảm xúc phức tạp khác.',
    objectives: 'Nghiên cứu và phát triển mô hình AI có khả năng phân tích cảm xúc chính xác từ văn bản tiếng Việt và tiếng Anh.',
    expectedOutcome: 'Hệ thống AI với độ chính xác > 90% trong việc phân loại cảm xúc, API RESTful, và dashboard theo dõi.',
    submittedBy: 'TS. Nguyễn Văn An',
    submitterAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    submitterRole: 'teacher',
    submitterEmail: 'nguyenvanan@university.edu.vn',
    company: 'VietAI Technologies',
    category: 'AI/Machine Learning',
    tags: ['NLP', 'Sentiment Analysis', 'Python', 'Deep Learning', 'TensorFlow'],
    requirements: ['Python programming', 'Machine Learning basics', 'Statistics', 'NLP fundamentals'],
    skills: ['Python', 'TensorFlow', 'NLTK', 'Pandas', 'Scikit-learn'],
    maxStudents: 2,
    estimatedDuration: '6 tháng',
    deadline: '2024-07-30',
    submittedAt: '2024-01-22',
    priority: 'high',
    status: 'pending',
    attachments: ['proposal.pdf', 'research_papers.zip', 'dataset_sample.csv'],
    comments: [
      {
        id: '1',
        author: 'PGS. Lê Thị Minh',
        content: 'Đề tài rất thú vị và có tính ứng dụng cao. Vui lòng bổ sung thêm về phương pháp đánh giá kết quả và so sánh với các mô hình hiện có.',
        timestamp: '2024-01-23 10:30',
        type: 'comment'
      }
    ]
  },
  {
    id: '2',
    title: 'Blockchain-based Voting System',
    description: 'Thiết kế hệ thống bỏ phiếu điện tử sử dụng công nghệ Blockchain để đảm bảo tính minh bạch, bảo mật và không thể chỉnh sửa. Hệ thống cho phép tổ chức các cuộc bỏ phiếu trực tuyến an toàn cho các tổ chức, trường học và cộng đồng.',
    objectives: 'Phát triển hệ thống bỏ phiếu an toàn và minh bạch sử dụng smart contracts.',
    expectedOutcome: 'Hệ thống bỏ phiếu hoàn chỉnh với giao diện web và mobile, đảm bảo tính bảo mật cao.',
    submittedBy: 'Nguyễn Thị Mai',
    submitterAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
    submitterRole: 'company',
    submitterEmail: 'mai.nguyen@blockchainvn.com',
    company: 'BlockChain Vietnam',
    category: 'Blockchain',
    tags: ['Blockchain', 'Smart Contracts', 'Solidity', 'Security', 'Ethereum'],
    requirements: ['Blockchain fundamentals', 'Cryptography', 'Web development', 'Smart contracts'],
    skills: ['Blockchain', 'Solidity', 'Web3.js', 'React', 'Node.js'],
    maxStudents: 3,
    estimatedDuration: '8 tháng',
    deadline: '2024-08-15',
    submittedAt: '2024-01-20',
    priority: 'medium',
    status: 'under-review',
    attachments: ['technical_specs.pdf', 'blockchain_architecture.png'],
    comments: [
      {
        id: '2',
        author: 'PGS. Lê Văn Cường',
        content: 'Cần làm rõ hơn về cơ chế đảm bảo quyền riêng tư của người bỏ phiếu và khả năng mở rộng của hệ thống.',
        timestamp: '2024-01-21 14:15',
        type: 'revision-request'
      }
    ]
  },
  {
    id: '3',
    title: 'IoT-based Smart Agriculture System',
    description: 'Phát triển hệ thống nông nghiệp thông minh sử dụng IoT để giám sát và điều khiển tự động việc tưới tiêu, bón phân dựa trên dữ liệu môi trường.',
    objectives: 'Tự động hóa quy trình chăm sóc cây trồng bằng công nghệ IoT và AI.',
    expectedOutcome: 'Hệ thống IoT hoàn chỉnh với mobile app và web dashboard để quản lý nông trại thông minh.',
    submittedBy: 'Phạm Minh Đức',
    submitterRole: 'student',
    submitterEmail: 'phamminhduc@student.edu.vn',
    supervisor: 'TS. Hoàng Văn Dũng',
    category: 'IoT',
    tags: ['IoT', 'Arduino', 'Sensors', 'Mobile App', 'Agriculture', 'Smart Farm'],
    requirements: ['Electronics basics', 'Programming (Python/C)', 'Mobile development', 'IoT protocols'],
    skills: ['IoT', 'Arduino', 'Raspberry Pi', 'Mobile App', 'Sensors'],
    maxStudents: 4,
    estimatedDuration: '5 tháng',
    deadline: '2024-06-30',
    submittedAt: '2024-01-18',
    priority: 'low',
    status: 'needs-revision',
    attachments: ['iot_proposal.pdf'],
    comments: [
      {
        id: '3',
        author: 'Admin',
        content: 'Đề tài cần bổ sung về tính khả thi, chi phí triển khai và so sánh với các giải pháp hiện có.',
        timestamp: '2024-01-19 09:00',
        type: 'revision-request'
      }
    ]
  }
];

const priorityConfig = {
  low: { label: 'Thấp', color: 'bg-green-100 text-green-800' },
  medium: { label: 'Trung bình', color: 'bg-yellow-100 text-yellow-800' },
  high: { label: 'Cao', color: 'bg-red-100 text-red-800' }
};

const statusConfig = {
  pending: { label: 'Chờ duyệt', color: 'bg-gray-100 text-gray-800' },
  'under-review': { label: 'Đang xem xét', color: 'bg-blue-100 text-blue-800' },
  'needs-revision': { label: 'Cần chỉnh sửa', color: 'bg-orange-100 text-orange-800' }
};

const roleConfig = {
  student: { label: 'Sinh viên', color: 'bg-blue-100 text-blue-800' },
  teacher: { label: 'Giảng viên', color: 'bg-green-100 text-green-800' },
  company: { label: 'Doanh nghiệp', color: 'bg-purple-100 text-purple-800' }
};

export function TopicApproval() {
  const [topics, setTopics] = useState<PendingTopic[]>(mockPendingTopics);
  const [selectedTopic, setSelectedTopic] = useState<PendingTopic | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [newComment, setNewComment] = useState('');
  const [revisionNote, setRevisionNote] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');

  const filteredTopics = topics.filter(topic => {
    const matchesSearch = topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         topic.submittedBy.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         topic.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || topic.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || topic.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const handleApproveTopic = (topicId: string) => {
    const topic = topics.find(t => t.id === topicId);
    setTopics(prev => prev.filter(topic => topic.id !== topicId));
    toast.success(`Đã duyệt đề tài "${topic?.title}" thành công`);
  };

  const handleRejectTopic = (topicId: string) => {
    if (!rejectionReason.trim()) {
      toast.error('Vui lòng nhập lý do từ chối');
      return;
    }
    
    const topic = topics.find(t => t.id === topicId);
    setTopics(prev => prev.filter(topic => topic.id !== topicId));
    toast.success(`Đã từ chối đề tài "${topic?.title}"`);
    setRejectionReason('');
  };

  const handleRequestRevision = (topicId: string) => {
    if (!revisionNote.trim()) {
      toast.error('Vui lòng nhập ghi chú yêu cầu chỉnh sửa');
      return;
    }

    setTopics(prev => prev.map(topic => 
      topic.id === topicId 
        ? {
            ...topic,
            status: 'needs-revision' as const,
            comments: [
              ...topic.comments,
              {
                id: Date.now().toString(),
                author: 'Admin',
                content: revisionNote,
                timestamp: new Date().toLocaleString('vi-VN'),
                type: 'revision-request' as const
              }
            ]
          }
        : topic
    ));
    setRevisionNote('');
    toast.success('Đã gửi yêu cầu chỉnh sửa');
  };

  const handleAddComment = (topicId: string) => {
    if (!newComment.trim()) return;

    setTopics(prev => prev.map(topic => 
      topic.id === topicId 
        ? {
            ...topic,
            comments: [
              ...topic.comments,
              {
                id: Date.now().toString(),
                author: 'Admin',
                content: newComment,
                timestamp: new Date().toLocaleString('vi-VN'),
                type: 'comment' as const
              }
            ]
          }
        : topic
    ));
    setNewComment('');
    toast.success('Đã thêm nhận xét');
  };

  const handleUpdateStatus = (topicId: string, newStatus: PendingTopic['status']) => {
    setTopics(prev => prev.map(topic => 
      topic.id === topicId ? { ...topic, status: newStatus } : topic
    ));
  };

  const getCommentIcon = (type: string) => {
    switch (type) {
      case 'revision-request':
        return <AlertTriangle className="size-4 text-orange-500" />;
      case 'approval-note':
        return <CheckCircle className="size-4 text-green-500" />;
      default:
        return <MessageSquare className="size-4 text-blue-500" />;
    }
  };

  const exportTopics = () => {
    toast.success('Xuất danh sách đề tài chờ duyệt thành công');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Duyệt đề tài</h1>
          <p className="text-muted-foreground mt-1">
            Xem xét và phê duyệt các đề tài đã được nộp
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="text-lg px-3 py-1 bg-blue-100 text-blue-800">
            {filteredTopics.length} đề tài chờ duyệt
          </Badge>
          <Button variant="outline" onClick={exportTopics}>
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
              <Clock className="size-5 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Chờ duyệt</p>
                <p className="text-2xl font-bold">
                  {topics.filter(t => t.status === 'pending').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Eye className="size-5 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Đang xem xét</p>
                <p className="text-2xl font-bold">
                  {topics.filter(t => t.status === 'under-review').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="size-5 text-orange-500" />
              <div>
                <p className="text-sm text-muted-foreground">Cần chỉnh sửa</p>
                <p className="text-2xl font-bold">
                  {topics.filter(t => t.status === 'needs-revision').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Star className="size-5 text-red-500" />
              <div>
                <p className="text-sm text-muted-foreground">Ưu tiên cao</p>
                <p className="text-2xl font-bold">
                  {topics.filter(t => t.priority === 'high').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  placeholder="Tìm kiếm đề tài, người nộp, danh mục..."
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
                <SelectItem value="pending">Chờ duyệt</SelectItem>
                <SelectItem value="under-review">Đang xem xét</SelectItem>
                <SelectItem value="needs-revision">Cần chỉnh sửa</SelectItem>
              </SelectContent>
            </Select>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Độ ưu tiên" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả độ ưu tiên</SelectItem>
                <SelectItem value="high">Cao</SelectItem>
                <SelectItem value="medium">Trung bình</SelectItem>
                <SelectItem value="low">Thấp</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Topics List */}
      <div className="space-y-4">
        {filteredTopics.map((topic, index) => (
          <motion.div
            key={topic.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="hover:shadow-md transition-all duration-200">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1 space-y-3">
                    {/* Header */}
                    <div>
                      <h3 className="text-lg font-semibold mb-2">{topic.title}</h3>
                      <div className="flex flex-wrap gap-2 mb-3">
                        <Badge className={statusConfig[topic.status].color}>
                          {statusConfig[topic.status].label}
                        </Badge>
                        <Badge className={priorityConfig[topic.priority].color}>
                          {priorityConfig[topic.priority].label}
                        </Badge>
                        <Badge className={roleConfig[topic.submitterRole].color}>
                          {roleConfig[topic.submitterRole].label}
                        </Badge>
                        <Badge variant="outline">{topic.category}</Badge>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground line-clamp-2">
                      {topic.description}
                    </p>

                    {/* Submitter Info */}
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center">
                        <Avatar className="size-6 mr-2">
                          <AvatarImage src={topic.submitterAvatar} />
                          <AvatarFallback>
                            <User className="size-3" />
                          </AvatarFallback>
                        </Avatar>
                        <span>Nộp bởi: <strong>{topic.submittedBy}</strong></span>
                      </div>
                      {topic.company && (
                        <div className="flex items-center">
                          <Building2 className="size-4 mr-1" />
                          <span>{topic.company}</span>
                        </div>
                      )}
                      <div className="flex items-center">
                        <Calendar className="size-4 mr-1" />
                        <span>{new Date(topic.submittedAt).toLocaleDateString('vi-VN')}</span>
                      </div>
                    </div>

                    {/* Quick Info */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>👥 {topic.maxStudents} sinh viên</span>
                      <span>⏱️ {topic.estimatedDuration}</span>
                      {topic.deadline && (
                        <span>📅 Hạn: {new Date(topic.deadline).toLocaleDateString('vi-VN')}</span>
                      )}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {topic.tags.slice(0, 5).map((tag, tagIndex) => (
                        <Badge key={tagIndex} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {topic.tags.length > 5 && (
                        <Badge variant="secondary" className="text-xs">
                          +{topic.tags.length - 5} khác
                        </Badge>
                      )}
                    </div>

                    {/* Comments indicator */}
                    {topic.comments.length > 0 && (
                      <div className="flex items-center text-sm text-muted-foreground">
                        <MessageSquare className="size-4 mr-1" />
                        <span>{topic.comments.length} nhận xét</span>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2 ml-4">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="outline" onClick={() => setSelectedTopic(topic)}>
                          <Eye className="size-4 mr-2" />
                          Xem chi tiết
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="text-xl">{topic.title}</DialogTitle>
                          <DialogDescription>
                            Chi tiết đề tài và quá trình duyệt
                          </DialogDescription>
                        </DialogHeader>
                        
                        {selectedTopic && (
                          <div className="mt-4 space-y-6">
                            {/* Topic Details */}
                            <div className="space-y-4">
                              <div>
                                <Label className="text-base font-medium">Mô tả chi tiết</Label>
                                <p className="text-muted-foreground mt-2 leading-relaxed">
                                  {selectedTopic.description}
                                </p>
                              </div>
                              
                              {selectedTopic.objectives && (
                                <div>
                                  <Label className="text-base font-medium">Mục tiêu</Label>
                                  <p className="text-muted-foreground mt-2 leading-relaxed">
                                    {selectedTopic.objectives}
                                  </p>
                                </div>
                              )}

                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label className="text-base font-medium">Yêu cầu</Label>
                                  <ul className="text-muted-foreground mt-2 space-y-1">
                                    {selectedTopic.requirements.map((req, index) => (
                                      <li key={index}>• {req}</li>
                                    ))}
                                  </ul>
                                </div>
                                
                                <div>
                                  <Label className="text-base font-medium">Kỹ năng</Label>
                                  <div className="flex flex-wrap gap-1 mt-2">
                                    {selectedTopic.skills.map((skill, index) => (
                                      <Badge key={index} variant="outline" className="text-xs">
                                        {skill}
                                      </Badge>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Comments */}
                            <div className="space-y-3">
                              <Label className="text-base font-medium">Nhận xét ({selectedTopic.comments.length})</Label>
                              {selectedTopic.comments.map((comment) => (
                                <Card key={comment.id}>
                                  <CardContent className="p-4">
                                    <div className="flex items-start space-x-3">
                                      {getCommentIcon(comment.type)}
                                      <div className="flex-1">
                                        <div className="flex items-center justify-between mb-1">
                                          <span className="font-medium">{comment.author}</span>
                                          <span className="text-xs text-muted-foreground">
                                            {comment.timestamp}
                                          </span>
                                        </div>
                                        <p className="text-sm">{comment.content}</p>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>
                              ))}
                              
                              {selectedTopic.comments.length === 0 && (
                                <div className="text-center py-4 text-muted-foreground">
                                  <MessageSquare className="size-8 mx-auto mb-2 opacity-50" />
                                  <p>Chưa có nhận xét nào</p>
                                </div>
                              )}
                              
                              <Separator />
                              
                              <div className="space-y-3">
                                <Label className="text-base font-medium">Thêm nhận xét</Label>
                                <Textarea
                                  value={newComment}
                                  onChange={(e) => setNewComment(e.target.value)}
                                  placeholder="Nhập nhận xét của bạn..."
                                  rows={3}
                                />
                                <Button 
                                  size="sm" 
                                  onClick={() => handleAddComment(selectedTopic.id)}
                                  disabled={!newComment.trim()}
                                >
                                  <Send className="size-4 mr-2" />
                                  Gửi nhận xét
                                </Button>
                              </div>
                            </div>

                            {/* Actions */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              {/* Approve */}
                              <Card className="border-green-200">
                                <CardContent className="p-4">
                                  <div className="text-center space-y-3">
                                    <CheckCircle className="size-8 text-green-500 mx-auto" />
                                    <h4 className="font-medium">Phê duyệt</h4>
                                    <p className="text-sm text-muted-foreground">
                                      Đề tài sẽ được công khai và sinh viên có thể đăng ký
                                    </p>
                                    <AlertDialog>
                                      <AlertDialogTrigger asChild>
                                        <Button className="w-full bg-green-600 hover:bg-green-700">
                                          Phê duyệt
                                        </Button>
                                      </AlertDialogTrigger>
                                      <AlertDialogContent>
                                        <AlertDialogHeader>
                                          <AlertDialogTitle>Xác nhận phê duyệt</AlertDialogTitle>
                                          <AlertDialogDescription>
                                            Bạn có chắc chắn muốn phê duyệt đề tài "{selectedTopic.title}" không?
                                          </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                          <AlertDialogCancel>Hủy</AlertDialogCancel>
                                          <AlertDialogAction 
                                            onClick={() => handleApproveTopic(selectedTopic.id)}
                                            className="bg-green-600 hover:bg-green-700"
                                          >
                                            Phê duyệt
                                          </AlertDialogAction>
                                        </AlertDialogFooter>
                                      </AlertDialogContent>
                                    </AlertDialog>
                                  </div>
                                </CardContent>
                              </Card>
                              
                              {/* Request Revision */}
                              <Card className="border-orange-200">
                                <CardContent className="p-4">
                                  <div className="space-y-3">
                                    <div className="text-center">
                                      <AlertTriangle className="size-8 text-orange-500 mx-auto" />
                                      <h4 className="font-medium mt-2">Yêu cầu chỉnh sửa</h4>
                                    </div>
                                    <Textarea
                                      value={revisionNote}
                                      onChange={(e) => setRevisionNote(e.target.value)}
                                      placeholder="Nhập ghi chú yêu cầu chỉnh sửa..."
                                      rows={3}
                                    />
                                    <Button 
                                      className="w-full bg-orange-600 hover:bg-orange-700"
                                      onClick={() => handleRequestRevision(selectedTopic.id)}
                                      disabled={!revisionNote.trim()}
                                    >
                                      Gửi yêu cầu
                                    </Button>
                                  </div>
                                </CardContent>
                              </Card>
                              
                              {/* Reject */}
                              <Card className="border-red-200">
                                <CardContent className="p-4">
                                  <div className="space-y-3">
                                    <div className="text-center">
                                      <XCircle className="size-8 text-red-500 mx-auto" />
                                      <h4 className="font-medium mt-2">Từ chối</h4>
                                    </div>
                                    <Textarea
                                      value={rejectionReason}
                                      onChange={(e) => setRejectionReason(e.target.value)}
                                      placeholder="Nhập lý do từ chối..."
                                      rows={3}
                                    />
                                    <AlertDialog>
                                      <AlertDialogTrigger asChild>
                                        <Button 
                                          variant="destructive" 
                                          className="w-full"
                                          disabled={!rejectionReason.trim()}
                                        >
                                          Từ chối
                                        </Button>
                                      </AlertDialogTrigger>
                                      <AlertDialogContent>
                                        <AlertDialogHeader>
                                          <AlertDialogTitle>Xác nhận từ chối</AlertDialogTitle>
                                          <AlertDialogDescription>
                                            Bạn có chắc chắn muốn từ chối đề tài "{selectedTopic.title}" không?
                                          </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                          <AlertDialogCancel>Hủy</AlertDialogCancel>
                                          <AlertDialogAction 
                                            onClick={() => handleRejectTopic(selectedTopic.id)}
                                            className="bg-red-600 hover:bg-red-700"
                                          >
                                            Từ chối
                                          </AlertDialogAction>
                                        </AlertDialogFooter>
                                      </AlertDialogContent>
                                    </AlertDialog>
                                  </div>
                                </CardContent>
                              </Card>
                            </div>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>

                    {/* Quick Actions */}
                    <div className="flex flex-col gap-1">
                      <Button 
                        size="sm" 
                        className="bg-green-600 hover:bg-green-700"
                        onClick={() => handleApproveTopic(topic.id)}
                      >
                        <CheckCircle className="size-3 mr-1" />
                        Duyệt
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleUpdateStatus(topic.id, 'under-review')}
                      >
                        <Eye className="size-3 mr-1" />
                        Xem xét
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredTopics.length === 0 && (
        <div className="text-center py-12">
          <FileText className="size-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">Không có đề tài nào</h3>
          <p className="text-muted-foreground">
            {searchQuery ? 'Không tìm thấy đề tài phù hợp với bộ lọc đã chọn.' : 'Chưa có đề tài nào chờ duyệt.'}
          </p>
        </div>
      )}
    </div>
  );
}
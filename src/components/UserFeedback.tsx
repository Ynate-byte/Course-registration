import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  AlertTriangle, 
  Bug, 
  MessageSquare, 
  User, 
  Calendar, 
  Filter,
  Search,
  CheckCircle,
  Clock,
  XCircle,
  Reply,
  Archive,
  Trash2,
  Star,
  TrendingUp
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner';

interface FeedbackItem {
  id: string;
  userId: string;
  userName: string;
  userRole: string;
  type: 'bug' | 'complaint' | 'suggestion' | 'system_error';
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'in_progress' | 'resolved' | 'closed';
  title: string;
  description: string;
  category: string;
  attachments?: string[];
  createdAt: string;
  updatedAt: string;
  assignedTo?: string;
  adminResponse?: string;
  rating?: number;
}

// Mock data
const mockFeedback: FeedbackItem[] = [
  {
    id: '1',
    userId: 'sv001',
    userName: 'Nguyễn Văn An',
    userRole: 'student',
    type: 'system_error',
    priority: 'high',
    status: 'pending',
    title: 'Lỗi không thể tải trang Kanban Board',
    description: 'Khi truy cập vào trang Kanban Board, trang bị trắng và không hiển thị nội dung. Lỗi này xảy ra từ hôm qua.',
    category: 'Kanban Board',
    createdAt: '2024-01-15 09:30:00',
    updatedAt: '2024-01-15 09:30:00'
  },
  {
    id: '2',
    userId: 'gv002',
    userName: 'Phạm Thị Bình',
    userRole: 'teacher',
    type: 'complaint',
    priority: 'medium',
    status: 'in_progress',
    title: 'Khiếu nại về việc không nhận được thông báo',
    description: 'Không nhận được thông báo khi sinh viên nộp báo cáo tuần. Đã kiểm tra cài đặt thông báo nhưng vẫn không hoạt động.',
    category: 'Notifications',
    createdAt: '2024-01-14 14:20:00',
    updatedAt: '2024-01-15 08:15:00',
    assignedTo: 'admin1'
  },
  {
    id: '3',
    userId: 'sv003',
    userName: 'Trần Minh Cường',
    userRole: 'student',
    type: 'bug',
    priority: 'low',
    status: 'resolved',
    title: 'Lỗi hiển thị tiếng Việt trong biểu đồ',
    description: 'Các ký tự tiếng Việt trong biểu đồ thống kê bị hi���n thị không đúng, xuất hiện ký tự lạ.',
    category: 'Statistics',
    createdAt: '2024-01-13 16:45:00',
    updatedAt: '2024-01-14 10:30:00',
    assignedTo: 'admin2',
    adminResponse: 'Đã cập nhật font encoding cho biểu đồ. Vui lòng kiểm tra lại.',
    rating: 5
  },
  {
    id: '4',
    userId: 'dn001',
    userName: 'Công ty ABC',
    userRole: 'company',
    type: 'suggestion',
    priority: 'medium',
    status: 'pending',
    title: 'Đề xuất thêm tính năng đánh giá doanh nghiệp',
    description: 'Đề xuất thêm tính năng cho phép doanh nghiệp đánh giá sinh viên sau khi hoàn thành đồ án.',
    category: 'Evaluations',
    createdAt: '2024-01-12 11:00:00',
    updatedAt: '2024-01-12 11:00:00'
  }
];

export function UserFeedback() {
  const [feedback, setFeedback] = useState<FeedbackItem[]>(mockFeedback);
  const [selectedFeedback, setSelectedFeedback] = useState<FeedbackItem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [responseText, setResponseText] = useState('');

  // Filter feedback
  const filteredFeedback = feedback.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const matchesType = typeFilter === 'all' || item.type === typeFilter;
    const matchesPriority = priorityFilter === 'all' || item.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesType && matchesPriority;
  });

  // Get statistics
  const stats = {
    total: feedback.length,
    pending: feedback.filter(f => f.status === 'pending').length,
    inProgress: feedback.filter(f => f.status === 'in_progress').length,
    resolved: feedback.filter(f => f.status === 'resolved').length,
    critical: feedback.filter(f => f.priority === 'critical').length
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'bug': return <Bug className="w-4 h-4" />;
      case 'complaint': return <AlertTriangle className="w-4 h-4" />;
      case 'suggestion': return <MessageSquare className="w-4 h-4" />;
      case 'system_error': return <XCircle className="w-4 h-4" />;
      default: return <MessageSquare className="w-4 h-4" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'bug': return 'Lỗi';
      case 'complaint': return 'Khiếu nại';
      case 'suggestion': return 'Đề xuất';
      case 'system_error': return 'Lỗi hệ thống';
      default: return 'Khác';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'in_progress': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'resolved': return 'bg-green-100 text-green-800 border-green-200';
      case 'closed': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleStatusChange = (feedbackId: string, newStatus: string) => {
    setFeedback(prev => prev.map(item => 
      item.id === feedbackId 
        ? { ...item, status: newStatus as any, updatedAt: new Date().toISOString() }
        : item
    ));
    toast.success('Đã cập nhật trạng thái phản hồi');
  };

  const handleAssignFeedback = (feedbackId: string, assignTo: string) => {
    setFeedback(prev => prev.map(item => 
      item.id === feedbackId 
        ? { ...item, assignedTo: assignTo, status: 'in_progress', updatedAt: new Date().toISOString() }
        : item
    ));
    toast.success('Đã phân công xử lý phản hồi');
  };

  const handleSendResponse = (feedbackId: string) => {
    if (!responseText.trim()) {
      toast.error('Vui lòng nhập nội dung phản hồi');
      return;
    }

    setFeedback(prev => prev.map(item => 
      item.id === feedbackId 
        ? { 
            ...item, 
            adminResponse: responseText, 
            status: 'resolved',
            updatedAt: new Date().toISOString() 
          }
        : item
    ));
    
    setResponseText('');
    setSelectedFeedback(null);
    toast.success('Đã gửi phản hồi thành công');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1>Quản lý phản hồi người dùng</h1>
        <p className="text-muted-foreground">
          Theo dõi và xử lý phản hồi, khiếu nại từ người dùng
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <MessageSquare className="w-8 h-8 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Tổng phản hồi</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-8 h-8 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Chờ xử lý</p>
                <p className="text-2xl font-bold">{stats.pending}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-8 h-8 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Đang xử lý</p>
                <p className="text-2xl font-bold">{stats.inProgress}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-8 h-8 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Đã giải quyết</p>
                <p className="text-2xl font-bold">{stats.resolved}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="w-8 h-8 text-red-500" />
              <div>
                <p className="text-sm text-muted-foreground">Khẩn cấp</p>
                <p className="text-2xl font-bold">{stats.critical}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Danh sách phản hồi</CardTitle>
          
          {/* Filters */}
          <div className="flex flex-wrap gap-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Tìm kiếm phản hồi..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Trạng thái" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả</SelectItem>
                <SelectItem value="pending">Chờ xử lý</SelectItem>
                <SelectItem value="in_progress">Đang xử lý</SelectItem>
                <SelectItem value="resolved">Đã giải quyết</SelectItem>
                <SelectItem value="closed">Đã đóng</SelectItem>
              </SelectContent>
            </Select>

            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Loại" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả</SelectItem>
                <SelectItem value="bug">Lỗi</SelectItem>
                <SelectItem value="complaint">Khiếu nại</SelectItem>
                <SelectItem value="suggestion">Đề xuất</SelectItem>
                <SelectItem value="system_error">Lỗi hệ thống</SelectItem>
              </SelectContent>
            </Select>

            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Độ ưu tiên" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả</SelectItem>
                <SelectItem value="critical">Khẩn cấp</SelectItem>
                <SelectItem value="high">Cao</SelectItem>
                <SelectItem value="medium">Trung bình</SelectItem>
                <SelectItem value="low">Thấp</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>

        <CardContent>
          <div className="space-y-4">
            {filteredFeedback.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="border rounded-lg p-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      {getTypeIcon(item.type)}
                      <h3 className="font-medium">{item.title}</h3>
                      <Badge className={getPriorityColor(item.priority)}>
                        {item.priority.toUpperCase()}
                      </Badge>
                      <Badge className={getStatusColor(item.status)}>
                        {item.status === 'pending' && 'Chờ xử lý'}
                        {item.status === 'in_progress' && 'Đang xử lý'}
                        {item.status === 'resolved' && 'Đã giải quyết'}
                        {item.status === 'closed' && 'Đã đóng'}
                      </Badge>
                    </div>
                    
                    <p className="text-muted-foreground text-sm mb-3">
                      {item.description}
                    </p>
                    
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {item.userName} ({item.userRole})
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(item.createdAt).toLocaleDateString('vi-VN')}
                      </div>
                      <span>#{item.category}</span>
                      {item.assignedTo && (
                        <span>Phụ trách: {item.assignedTo}</span>
                      )}
                    </div>

                    {item.adminResponse && (
                      <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-md">
                        <p className="text-sm"><strong>Phản hồi:</strong> {item.adminResponse}</p>
                        {item.rating && (
                          <div className="flex items-center gap-1 mt-2">
                            <span className="text-sm">Đánh giá:</span>
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < item.rating! ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2 ml-4">
                    {item.status === 'pending' && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleAssignFeedback(item.id, 'admin1')}
                      >
                        Nhận xử lý
                      </Button>
                    )}
                    
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setSelectedFeedback(item)}
                        >
                          <Reply className="w-4 h-4 mr-1" />
                          Phản hồi
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Phản hồi cho: {item.title}</DialogTitle>
                          <DialogDescription>
                            Gửi phản hồi cho {item.userName}
                          </DialogDescription>
                        </DialogHeader>
                        
                        <div className="space-y-4">
                          <div className="p-4 bg-muted rounded-lg">
                            <p><strong>Nội dung phản hồi:</strong></p>
                            <p className="text-sm text-muted-foreground mt-1">
                              {item.description}
                            </p>
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium mb-2">
                              Trạng thái
                            </label>
                            <Select
                              value={item.status}
                              onValueChange={(value) => handleStatusChange(item.id, value)}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pending">Chờ xử lý</SelectItem>
                                <SelectItem value="in_progress">Đang xử lý</SelectItem>
                                <SelectItem value="resolved">Đã giải quyết</SelectItem>
                                <SelectItem value="closed">Đã đóng</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div>
                            <label className="block text-sm font-medium mb-2">
                              Nội dung phản hồi
                            </label>
                            <Textarea
                              placeholder="Nhập nội dung phản hồi..."
                              value={responseText}
                              onChange={(e) => setResponseText(e.target.value)}
                              rows={4}
                            />
                          </div>
                          
                          <div className="flex justify-end gap-2">
                            <DialogTrigger asChild>
                              <Button variant="outline">Hủy</Button>
                            </DialogTrigger>
                            <Button onClick={() => handleSendResponse(item.id)}>
                              Gửi phản hồi
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </motion.div>
            ))}
            
            {filteredFeedback.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                Không tìm thấy phản hồi nào
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
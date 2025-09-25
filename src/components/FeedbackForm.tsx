import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  MessageSquare, 
  Bug, 
  AlertTriangle, 
  Lightbulb,
  XCircle,
  Send,
  Upload,
  X,
  Star
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Badge } from './ui/badge';
import { useAuth } from './AuthContext';
import { toast } from 'sonner';

interface FeedbackFormData {
  type: 'bug' | 'complaint' | 'suggestion' | 'system_error';
  priority: 'low' | 'medium' | 'high' | 'critical';
  category: string;
  title: string;
  description: string;
  attachments: File[];
  expectedBehavior?: string;
  actualBehavior?: string;
  stepsToReproduce?: string;
}

interface FeedbackSubmission {
  id: string;
  type: string;
  title: string;
  status: 'pending' | 'in_progress' | 'resolved' | 'closed';
  createdAt: string;
  adminResponse?: string;
  rating?: number;
}

export function FeedbackForm() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FeedbackFormData>({
    type: 'bug',
    priority: 'medium',
    category: '',
    title: '',
    description: '',
    attachments: [],
    expectedBehavior: '',
    actualBehavior: '',
    stepsToReproduce: ''
  });

  // Mock submitted feedback for display
  const [submittedFeedback, setSubmittedFeedback] = useState<FeedbackSubmission[]>([
    {
      id: '1',
      type: 'system_error',
      title: 'Lỗi không thể tải trang Dashboard',
      status: 'resolved',
      createdAt: '2024-01-10',
      adminResponse: 'Đã khắc phục lỗi cache. Vui lòng xóa cache trình duyệt và thử lại.',
      rating: 5
    }
  ]);

  const categories = [
    'Dashboard',
    'Kanban Board',
    'Topic Management',
    'Group Management',
    'Reports & Analytics',
    'Notifications',
    'User Profile',
    'Statistics',
    'Evaluations',
    'Messages',
    'System Settings',
    'Authentication',
    'Other'
  ];

  const feedbackTypes = [
    {
      value: 'bug',
      label: 'Lỗi phần mềm',
      icon: <Bug className="w-5 h-5" />,
      description: 'Báo cáo lỗi hoặc sự cố kỹ thuật'
    },
    {
      value: 'system_error',
      label: 'Lỗi hệ thống',
      icon: <XCircle className="w-5 h-5" />,
      description: 'Lỗi nghiêm trọng ảnh hưởng đến hệ thống'
    },
    {
      value: 'complaint',
      label: 'Khiếu nại',
      icon: <AlertTriangle className="w-5 h-5" />,
      description: 'Khiếu nại về dịch vụ hoặc quy trình'
    },
    {
      value: 'suggestion',
      label: 'Đề xuất cải tiến',
      icon: <Lightbulb className="w-5 h-5" />,
      description: 'Ý tưởng cải thiện tính năng hoặc giao diện'
    }
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setFormData(prev => ({
      ...prev,
      attachments: [...prev.attachments, ...files]
    }));
  };

  const removeAttachment = (index: number) => {
    setFormData(prev => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description || !formData.category) {
      toast.error('Vui lòng điền đầy đủ thông tin bắt buộc');
      return;
    }

    // Mock submission
    const newSubmission: FeedbackSubmission = {
      id: Date.now().toString(),
      type: formData.type,
      title: formData.title,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0]
    };

    setSubmittedFeedback(prev => [newSubmission, ...prev]);
    
    // Reset form
    setFormData({
      type: 'bug',
      priority: 'medium',
      category: '',
      title: '',
      description: '',
      attachments: [],
      expectedBehavior: '',
      actualBehavior: '',
      stepsToReproduce: ''
    });
    
    setCurrentStep(1);
    setIsOpen(false);
    toast.success('Phản hồi đã được gửi thành công! Chúng tôi sẽ xem xét và phản hồi sớm nhất.');
  };

  const handleRating = (feedbackId: string, rating: number) => {
    setSubmittedFeedback(prev => prev.map(item => 
      item.id === feedbackId ? { ...item, rating } : item
    ));
    toast.success('Cảm ơn bạn đã đánh giá!');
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

  const renderStep1 = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-3">
          Loại phản hồi <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {feedbackTypes.map((type) => (
            <div
              key={type.value}
              onClick={() => setFormData(prev => ({ ...prev, type: type.value as any }))}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                formData.type === type.value 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-md ${
                  formData.type === type.value ? 'bg-primary text-white' : 'bg-muted'
                }`}>
                  {type.icon}
                </div>
                <div>
                  <h4 className="font-medium">{type.label}</h4>
                  <p className="text-sm text-muted-foreground">{type.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Danh mục <span className="text-red-500">*</span>
        </label>
        <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
          <SelectTrigger>
            <SelectValue placeholder="Chọn danh mục" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Độ ưu tiên
        </label>
        <Select value={formData.priority} onValueChange={(value) => setFormData(prev => ({ ...prev, priority: value as any }))}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="low">Thấp</SelectItem>
            <SelectItem value="medium">Trung bình</SelectItem>
            <SelectItem value="high">Cao</SelectItem>
            <SelectItem value="critical">Khẩn cấp</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">
          Tiêu đề <span className="text-red-500">*</span>
        </label>
        <Input
          placeholder="Nhập tiêu đề ngắn gọn"
          value={formData.title}
          onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">
          Mô tả chi tiết <span className="text-red-500">*</span>
        </label>
        <Textarea
          placeholder="Mô tả chi tiết về vấn đề hoặc đề xuất của bạn"
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          rows={4}
        />
      </div>

      {(formData.type === 'bug' || formData.type === 'system_error') && (
        <>
          <div>
            <label className="block text-sm font-medium mb-2">
              Kết quả mong đợi
            </label>
            <Textarea
              placeholder="Mô tả những gì bạn mong đợi sẽ xảy ra"
              value={formData.expectedBehavior}
              onChange={(e) => setFormData(prev => ({ ...prev, expectedBehavior: e.target.value }))}
              rows={2}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Kết quả thực tế
            </label>
            <Textarea
              placeholder="Mô tả những gì thực sự xảy ra"
              value={formData.actualBehavior}
              onChange={(e) => setFormData(prev => ({ ...prev, actualBehavior: e.target.value }))}
              rows={2}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Các bước tái hiện lỗi
            </label>
            <Textarea
              placeholder="1. Mở trang Dashboard
2. Click vào button 'Tạo mới'
3. Lỗi xuất hiện..."
              value={formData.stepsToReproduce}
              onChange={(e) => setFormData(prev => ({ ...prev, stepsToReproduce: e.target.value }))}
              rows={3}
            />
          </div>
        </>
      )}

      <div>
        <label className="block text-sm font-medium mb-2">
          Đính kèm file (tùy chọn)
        </label>
        <div className="space-y-2">
          <Input
            type="file"
            multiple
            accept="image/*,.pdf,.doc,.docx,.txt"
            onChange={handleFileUpload}
            className="cursor-pointer"
          />
          {formData.attachments.length > 0 && (
            <div className="space-y-2">
              {formData.attachments.map((file, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-muted rounded-md">
                  <span className="text-sm">{file.name}</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeAttachment(index)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2>Phản hồi & Hỗ trợ</h2>
          <p className="text-muted-foreground">
            Gửi phản hồi để giúp chúng tôi cải thiện hệ thống
          </p>
        </div>
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button>
              <MessageSquare className="w-4 h-4 mr-2" />
              Gửi phản hồi
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Gửi phản hồi mới</DialogTitle>
              <DialogDescription>
                Bước {currentStep}/2: {currentStep === 1 ? 'Chọn loại phản hồi' : 'Chi tiết phản hồi'}
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {currentStep === 1 ? renderStep1() : renderStep2()}
              
              <div className="flex justify-between">
                {currentStep > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setCurrentStep(prev => prev - 1)}
                  >
                    Quay lại
                  </Button>
                )}
                
                <div className="ml-auto space-x-2">
                  {currentStep < 2 ? (
                    <Button
                      type="button"
                      onClick={() => setCurrentStep(prev => prev + 1)}
                      disabled={!formData.type || !formData.category}
                    >
                      Tiếp theo
                    </Button>
                  ) : (
                    <Button type="submit">
                      <Send className="w-4 h-4 mr-2" />
                      Gửi phản hồi
                    </Button>
                  )}
                </div>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Submitted Feedback */}
      <Card>
        <CardHeader>
          <CardTitle>Phản hồi đã gửi</CardTitle>
        </CardHeader>
        <CardContent>
          {submittedFeedback.length > 0 ? (
            <div className="space-y-4">
              {submittedFeedback.map((feedback) => (
                <motion.div
                  key={feedback.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border rounded-lg p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-medium">{feedback.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        Gửi ngày: {new Date(feedback.createdAt).toLocaleDateString('vi-VN')}
                      </p>
                    </div>
                    <Badge className={getStatusColor(feedback.status)}>
                      {feedback.status === 'pending' && 'Chờ xử lý'}
                      {feedback.status === 'in_progress' && 'Đang xử lý'}
                      {feedback.status === 'resolved' && 'Đã giải quyết'}
                      {feedback.status === 'closed' && 'Đã đóng'}
                    </Badge>
                  </div>
                  
                  {feedback.adminResponse && (
                    <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-md">
                      <p className="text-sm"><strong>Phản hồi từ quản trị viên:</strong></p>
                      <p className="text-sm mt-1">{feedback.adminResponse}</p>
                      
                      {!feedback.rating && (
                        <div className="mt-3">
                          <p className="text-sm font-medium mb-2">Đánh giá phản hồi:</p>
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Button
                                key={star}
                                variant="ghost"
                                size="sm"
                                className="p-1 h-auto"
                                onClick={() => handleRating(feedback.id, star)}
                              >
                                <Star className="w-5 h-5 text-yellow-400 hover:fill-current" />
                              </Button>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {feedback.rating && (
                        <div className="mt-3">
                          <p className="text-sm">Đánh giá của bạn:</p>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < feedback.rating! ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Bạn chưa gửi phản hồi nào</p>
              <p className="text-sm">Click "Gửi phản hồi" để bắt đầu</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
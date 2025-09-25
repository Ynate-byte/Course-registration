import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Star, 
  Eye, 
  Edit, 
  FileText, 
  Calendar, 
  Clock, 
  User, 
  CheckCircle, 
  AlertTriangle,
  Download,
  Filter,
  Search,
  Plus,
  BarChart3,
  Award,
  MessageSquare,
  History,
  TrendingDown
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import { Slider } from './ui/slider';
import { useAuth } from './AuthContext';
import { toast } from "sonner@2.0.3";

interface EvaluationCriteria {
  id: string;
  name: string;
  weight: number;
  maxScore: number;
  description: string;
}

interface EvaluationHistory {
  id: string;
  action: string;
  date: string;
  user: string;
  details: string;
}

interface Evaluation {
  id: string;
  projectTitle: string;
  groupName: string;
  studentNames: string[];
  evaluator: string;
  evaluationType: 'midterm' | 'final' | 'presentation' | 'report';
  status: 'pending' | 'in-progress' | 'completed' | 'published';
  scheduledDate: string;
  submittedDate?: string;
  overallScore?: number;
  criteriaScores: { [criteriaId: string]: number };
  feedback: string;
  recommendations: string;
  attachments: string[];
  rubricUsed: string;
  isPublic: boolean;
  history: EvaluationHistory[];
}

const evaluationCriteria: EvaluationCriteria[] = [
  {
    id: 'technical',
    name: 'Kỹ thuật',
    weight: 30,
    maxScore: 10,
    description: 'Đánh giá về mặt kỹ thuật, implementation, code quality'
  },
  {
    id: 'innovation',
    name: 'Tính sáng tạo',
    weight: 20,
    maxScore: 10,
    description: 'Tính mới mẻ, sáng tạo trong giải pháp'
  },
  {
    id: 'presentation',
    name: 'Thuyết trình',
    weight: 15,
    maxScore: 10,
    description: 'Kỹ năng thuyết trình, truyền đạt'
  },
  {
    id: 'documentation',
    name: 'Tài liệu',
    weight: 15,
    maxScore: 10,
    description: 'Chất lượng tài liệu, báo cáo'
  },
  {
    id: 'teamwork',
    name: 'Làm việc nhóm',
    weight: 10,
    maxScore: 10,
    description: 'Khả năng phối hợp, chia sẻ công việc'
  },
  {
    id: 'timeline',
    name: 'Tiến độ',
    weight: 10,
    maxScore: 10,
    description: 'Quản lý thời gian, đáp ứng deadline'
  }
];

const mockEvaluations: Evaluation[] = [
  {
    id: '1',
    projectTitle: 'Hệ thống AI Chatbot cho Giáo dục',
    groupName: 'AI Research Team',
    studentNames: ['Nguyễn Văn An', 'Trần Thị Bình', 'Lê Minh Châu'],
    evaluator: 'TS. Nguyễn Văn A',
    evaluationType: 'midterm',
    status: 'completed',
    scheduledDate: '2024-01-25',
    submittedDate: '2024-01-25',
    overallScore: 8.5,
    criteriaScores: {
      technical: 9,
      innovation: 8,
      presentation: 8,
      documentation: 8,
      teamwork: 9,
      timeline: 8
    },
    feedback: 'Dự án có tiềm năng tốt, team thể hiện kỹ năng kỹ thuật vững vàng. Cần cải thiện phần documentation và tối ưu hóa performance.',
    recommendations: 'Nên focus vào việc optimize model performance và cải thiện user experience. Tăng cường testing để đảm bảo reliability.',
    attachments: ['evaluation_report.pdf', 'presentation_slides.pptx'],
    rubricUsed: 'Standard Project Evaluation Rubric v2.1',
    isPublic: true,
    history: [
      {
        id: 'h1',
        action: 'Tạo đánh giá',
        date: '2024-01-20',
        user: 'TS. Nguyễn Văn A',
        details: 'Khởi tạo đánh giá giữa kỳ cho nhóm AI Research Team'
      },
      {
        id: 'h2',
        action: 'Bắt đầu đánh giá',
        date: '2024-01-25',
        user: 'TS. Nguyễn Văn A',
        details: 'Bắt đầu quá trình đánh giá chi tiết'
      },
      {
        id: 'h3',
        action: 'Hoàn thành chấm điểm',
        date: '2024-01-25',
        user: 'TS. Nguyễn Văn A',
        details: 'Hoàn thành chấm điểm theo từng tiêu chí. Điểm tổng: 8.5/10'
      },
      {
        id: 'h4',
        action: 'Thêm nhận xét',
        date: '2024-01-25',
        user: 'TS. Nguyễn Văn A',
        details: 'Thêm nhận xét chi tiết và đề xuất cải thiện'
      },
      {
        id: 'h5',
        action: 'Công bố kết quả',
        date: '2024-01-26',
        user: 'TS. Nguyễn Văn A',
        details: 'Công bố kết quả đánh giá cho sinh viên'
      }
    ]
  },
  {
    id: '2',
    projectTitle: 'Blockchain-based Supply Chain Management',
    groupName: 'Blockchain Developers',
    studentNames: ['Phạm Quốc Cường', 'Hoàng Thị Dung'],
    evaluator: 'ThS. Trần Văn Đức',
    evaluationType: 'presentation',
    status: 'in-progress',
    scheduledDate: '2024-01-30',
    criteriaScores: {
      technical: 0,
      innovation: 0,
      presentation: 0,
      documentation: 0,
      teamwork: 0,
      timeline: 0
    },
    feedback: '',
    recommendations: '',
    attachments: [],
    rubricUsed: 'Blockchain Project Rubric v1.0',
    isPublic: false,
    history: [
      {
        id: 'h6',
        action: 'Tạo đánh giá',
        date: '2024-01-25',
        user: 'ThS. Trần Văn Đức',
        details: 'Lên lịch đánh giá thuyết trình cho nhóm Blockchain Developers'
      }
    ]
  },
  {
    id: '3',
    projectTitle: 'IoT Smart Home Automation System',
    groupName: 'IoT Innovation Lab',
    studentNames: ['Vũ Thành Nam', 'Đỗ Thị Mai', 'Bùi Văn Hùng'],
    evaluator: 'TS. Phạm Quốc Cường',
    evaluationType: 'report',
    status: 'pending',
    scheduledDate: '2024-02-05',
    criteriaScores: {
      technical: 0,
      innovation: 0,
      presentation: 0,
      documentation: 0,
      teamwork: 0,
      timeline: 0
    },
    feedback: '',
    recommendations: '',
    attachments: [],
    rubricUsed: 'IoT Project Evaluation Rubric v1.2',
    isPublic: false,
    history: [
      {
        id: 'h7',
        action: 'Tạo đánh giá',
        date: '2024-01-30',
        user: 'TS. Phạm Quốc Cường',
        details: 'Tạo đánh giá báo cáo cho nhóm IoT Innovation Lab'
      }
    ]
  }
];

const statusConfig = {
  pending: { label: 'Chờ đánh giá', color: 'bg-gray-100 text-gray-800' },
  'in-progress': { label: 'Đang đánh giá', color: 'bg-blue-100 text-blue-800' },
  completed: { label: 'Hoàn thành', color: 'bg-green-100 text-green-800' },
  published: { label: 'Đã công bố', color: 'bg-purple-100 text-purple-800' }
};

const evaluationTypeConfig = {
  midterm: { label: 'Giữa kỳ', color: 'bg-blue-100 text-blue-800' },
  final: { label: 'Cuối kỳ', color: 'bg-green-100 text-green-800' },
  presentation: { label: 'Thuyết trình', color: 'bg-purple-100 text-purple-800' },
  report: { label: 'Báo cáo', color: 'bg-orange-100 text-orange-800' }
};

interface EvaluationsProps {
  userRole: 'student' | 'teacher' | 'admin' | 'company';
}

export function Evaluations({ userRole }: EvaluationsProps) {
  const [evaluations, setEvaluations] = useState<Evaluation[]>(mockEvaluations);
  const [selectedEvaluation, setSelectedEvaluation] = useState<Evaluation | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [editingCriteria, setEditingCriteria] = useState<{ [key: string]: number }>({});
  const [feedbackText, setFeedbackText] = useState('');
  const [recommendationsText, setRecommendationsText] = useState('');
  const { user } = useAuth();

  const filteredEvaluations = evaluations.filter(evaluation => {
    const matchesSearch = evaluation.projectTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         evaluation.groupName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         evaluation.studentNames.some(name => name.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || evaluation.status === statusFilter;
    const matchesType = typeFilter === 'all' || evaluation.evaluationType === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  // Groups that haven't submitted reports near deadline
  const groupsNearDeadline = [
    { group: 'Machine Learning Team', project: 'Hệ thống phân tích cảm xúc', deadline: '2024-02-01', daysLeft: 3 },
    { group: 'Data Science Lab', project: 'Dự đoán xu hướng thị trường', deadline: '2024-02-02', daysLeft: 4 },
    { group: 'Security Research', project: 'Phân tích lỗ hổng bảo mật', deadline: '2024-02-03', daysLeft: 5 }
  ];

  const handleViewEvaluation = (evaluation: Evaluation) => {
    setSelectedEvaluation(evaluation);
    setEditingCriteria(evaluation.criteriaScores);
    setFeedbackText(evaluation.feedback);
    setRecommendationsText(evaluation.recommendations);
  };

  const handleSaveEvaluation = () => {
    if (!selectedEvaluation) return;

    const overallScore = calculateOverallScore(editingCriteria);
    
    setEvaluations(prev => prev.map(evaluation =>
      evaluation.id === selectedEvaluation.id
        ? {
            ...evaluation,
            criteriaScores: editingCriteria,
            feedback: feedbackText,
            recommendations: recommendationsText,
            overallScore,
            status: 'completed' as const,
            submittedDate: new Date().toISOString().split('T')[0],
            history: [
              ...evaluation.history,
              {
                id: `h${Date.now()}`,
                action: 'Cập nhật điểm số',
                date: new Date().toISOString().split('T')[0],
                user: user?.name || 'System',
                details: `Cập nhật điểm tổng: ${overallScore.toFixed(1)}/10`
              }
            ]
          }
        : evaluation
    ));

    toast.success('Đã lưu đánh giá thành công');
    setSelectedEvaluation(null);
  };

  const handlePublishEvaluation = (evaluationId: string) => {
    setEvaluations(prev => prev.map(evaluation =>
      evaluation.id === evaluationId
        ? { 
            ...evaluation, 
            status: 'published' as const, 
            isPublic: true,
            history: [
              ...evaluation.history,
              {
                id: `h${Date.now()}`,
                action: 'Công bố kết quả',
                date: new Date().toISOString().split('T')[0],
                user: user?.name || 'System',
                details: 'Công bố kết quả đánh giá cho sinh viên'
              }
            ]
          }
        : evaluation
    ));
    toast.success('Đã công bố kết quả đánh giá');
  };

  const calculateOverallScore = (scores: { [key: string]: number }) => {
    let totalWeightedScore = 0;
    let totalWeight = 0;

    evaluationCriteria.forEach(criteria => {
      const score = scores[criteria.id] || 0;
      totalWeightedScore += (score * criteria.weight);
      totalWeight += criteria.weight;
    });

    return totalWeight > 0 ? totalWeightedScore / totalWeight : 0;
  };

  const getScoreColor = (score: number) => {
    if (score >= 8.5) return 'text-green-600';
    if (score >= 7) return 'text-blue-600';
    if (score >= 5.5) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="size-4 text-green-500" />;
      case 'published':
        return <Award className="size-4 text-purple-500" />;
      case 'in-progress':
        return <Clock className="size-4 text-blue-500" />;
      default:
        return <AlertTriangle className="size-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Đánh giá dự án</h1>
          <p className="text-muted-foreground mt-1">
            Quản lý và thực hiện đánh giá các dự án sinh viên
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="size-4 mr-2" />
            Xuất báo cáo
          </Button>
          <Button onClick={() => setShowCreateDialog(true)}>
            <Plus className="size-4 mr-2" />
            Tạo đánh giá mới
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <FileText className="size-5 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Tổng đánh giá</p>
                <p className="text-2xl font-bold">{evaluations.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="size-5 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Hoàn thành</p>
                <p className="text-2xl font-bold">
                  {evaluations.filter(e => e.status === 'completed' || e.status === 'published').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="size-5 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Đang chờ</p>
                <p className="text-2xl font-bold">
                  {evaluations.filter(e => e.status === 'pending' || e.status === 'in-progress').length}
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
                <p className="text-sm text-muted-foreground">Điểm TB</p>
                <p className="text-2xl font-bold">
                  {(evaluations.filter(e => e.overallScore)
                    .reduce((sum, e) => sum + (e.overallScore || 0), 0) / 
                    evaluations.filter(e => e.overallScore).length || 0).toFixed(1)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="evaluations" className="space-y-4">
        <TabsList>
          <TabsTrigger value="evaluations">Danh sách đánh giá</TabsTrigger>
          <TabsTrigger value="analytics">Phân tích</TabsTrigger>
        </TabsList>

        <TabsContent value="evaluations" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input
                      placeholder="Tìm kiếm dự án, nhóm, sinh viên..."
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
                    <SelectItem value="pending">Chờ đánh giá</SelectItem>
                    <SelectItem value="in-progress">Đang đánh giá</SelectItem>
                    <SelectItem value="completed">Hoàn thành</SelectItem>
                    <SelectItem value="published">Đã công bố</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Loại đánh giá" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả loại</SelectItem>
                    <SelectItem value="midterm">Giữa kỳ</SelectItem>
                    <SelectItem value="final">Cuối kỳ</SelectItem>
                    <SelectItem value="presentation">Thuyết trình</SelectItem>
                    <SelectItem value="report">Báo cáo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Evaluations List */}
          <div className="space-y-4">
            {filteredEvaluations.map((evaluation, index) => (
              <motion.div
                key={evaluation.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-md transition-all duration-200">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 space-y-3">
                        {/* Header */}
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-lg font-semibold mb-1">{evaluation.projectTitle}</h3>
                            <p className="text-sm text-muted-foreground mb-2">
                              Nhóm: {evaluation.groupName} • Đánh giá bởi: {evaluation.evaluator}
                            </p>
                            <div className="flex items-center gap-2 mb-3">
                              <Badge className={statusConfig[evaluation.status].color}>
                                {getStatusIcon(evaluation.status)}
                                <span className="ml-1">{statusConfig[evaluation.status].label}</span>
                              </Badge>
                              <Badge className={evaluationTypeConfig[evaluation.evaluationType].color}>
                                {evaluationTypeConfig[evaluation.evaluationType].label}
                              </Badge>
                              {evaluation.overallScore && (
                                <Badge variant="secondary">
                                  <Star className="size-3 mr-1" />
                                  {evaluation.overallScore.toFixed(1)}/10
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Students */}
                        <div>
                          <p className="text-sm font-medium mb-1">Sinh viên:</p>
                          <div className="flex flex-wrap gap-1">
                            {evaluation.studentNames.map((name, i) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                {name}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Score Breakdown */}
                        {evaluation.overallScore && (
                          <div>
                            <p className="text-sm font-medium mb-2">Chi tiết điểm:</p>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
                              {evaluationCriteria.map(criteria => {
                                const score = evaluation.criteriaScores[criteria.id];
                                return (
                                  <div key={criteria.id} className="flex justify-between">
                                    <span className="text-muted-foreground">{criteria.name}:</span>
                                    <span className={`font-medium ${getScoreColor(score)}`}>
                                      {score}/10
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* Feedback Preview */}
                        {evaluation.feedback && (
                          <div className="bg-muted/50 rounded-md p-3">
                            <p className="text-sm font-medium mb-1">Nhận xét:</p>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {evaluation.feedback}
                            </p>
                          </div>
                        )}

                        {/* Meta info */}
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center">
                              <Calendar className="size-3 mr-1" />
                              <span>Lịch đánh giá: {new Date(evaluation.scheduledDate).toLocaleDateString('vi-VN')}</span>
                            </div>
                            {evaluation.submittedDate && (
                              <div className="flex items-center">
                                <Clock className="size-3 mr-1" />
                                <span>Hoàn thành: {new Date(evaluation.submittedDate).toLocaleDateString('vi-VN')}</span>
                              </div>
                            )}
                          </div>
                          {evaluation.attachments.length > 0 && (
                            <span>{evaluation.attachments.length} file đính kèm</span>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col gap-2 ml-4">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" onClick={() => handleViewEvaluation(evaluation)}>
                              {evaluation.status === 'pending' || evaluation.status === 'in-progress' ? (
                                <>
                                  <Edit className="size-4 mr-2" />
                                  Đánh giá
                                </>
                              ) : (
                                <>
                                  <Eye className="size-4 mr-2" />
                                  Xem chi tiết
                                </>
                              )}
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle className="text-xl">
                                Đánh giá dự án - {selectedEvaluation?.projectTitle}
                              </DialogTitle>
                              <DialogDescription>
                                {selectedEvaluation?.groupName} • {selectedEvaluation && evaluationTypeConfig[selectedEvaluation.evaluationType].label}
                              </DialogDescription>
                            </DialogHeader>
                            
                            {selectedEvaluation && (
                              <Tabs defaultValue="evaluation" className="mt-4">
                                <TabsList>
                                  <TabsTrigger value="evaluation">Đánh giá</TabsTrigger>
                                  <TabsTrigger value="rubric">Rubric</TabsTrigger>
                                  <TabsTrigger value="history">Lịch sử</TabsTrigger>
                                </TabsList>
                                
                                <TabsContent value="evaluation" className="space-y-4">
                                  {/* Criteria Scoring */}
                                  <Card>
                                    <CardHeader>
                                      <CardTitle>Chấm điểm theo tiêu chí</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                      {evaluationCriteria.map(criteria => (
                                        <div key={criteria.id} className="space-y-2">
                                          <div className="flex items-center justify-between">
                                            <Label className="font-medium">
                                              {criteria.name} ({criteria.weight}%)
                                            </Label>
                                            <span className="text-sm font-medium">
                                              {editingCriteria[criteria.id] || 0}/10
                                            </span>
                                          </div>
                                          <p className="text-sm text-muted-foreground mb-2">
                                            {criteria.description}
                                          </p>
                                          <Slider
                                            value={[editingCriteria[criteria.id] || 0]}
                                            onValueChange={(value) => 
                                              setEditingCriteria(prev => ({ ...prev, [criteria.id]: value[0] }))
                                            }
                                            min={0}
                                            max={10}
                                            step={0.5}
                                            className="w-full"
                                            disabled={selectedEvaluation.status === 'published'}
                                          />
                                        </div>
                                      ))}
                                    </CardContent>
                                  </Card>

                                  {/* Overall Score */}
                                  <Card>
                                    <CardContent className="p-4">
                                      <div className="text-center">
                                        <p className="text-sm text-muted-foreground mb-1">Điểm tổng kết</p>
                                        <p className={`text-3xl font-bold ${getScoreColor(calculateOverallScore(editingCriteria))}`}>
                                          {calculateOverallScore(editingCriteria).toFixed(1)}/10
                                        </p>
                                      </div>
                                    </CardContent>
                                  </Card>

                                  {/* Feedback */}
                                  <div className="space-y-4">
                                    <div>
                                      <Label htmlFor="feedback">Nhận xét chi tiết</Label>
                                      <Textarea
                                        id="feedback"
                                        value={feedbackText}
                                        onChange={(e) => setFeedbackText(e.target.value)}
                                        placeholder="Nhập nhận xét chi tiết về dự án..."
                                        rows={4}
                                        disabled={selectedEvaluation.status === 'published'}
                                      />
                                    </div>
                                    <div>
                                      <Label htmlFor="recommendations">Đề xuất cải thiện</Label>
                                      <Textarea
                                        id="recommendations"
                                        value={recommendationsText}
                                        onChange={(e) => setRecommendationsText(e.target.value)}
                                        placeholder="Đề xuất các hướng cải thiện..."
                                        rows={3}
                                        disabled={selectedEvaluation.status === 'published'}
                                      />
                                    </div>
                                  </div>

                                  {/* Actions */}
                                  {selectedEvaluation.status !== 'published' && (
                                    <div className="flex gap-2 pt-4">
                                      <Button onClick={handleSaveEvaluation}>
                                        Lưu đánh giá
                                      </Button>
                                      {selectedEvaluation.status === 'completed' && (
                                        <Button 
                                          variant="outline"
                                          onClick={() => handlePublishEvaluation(selectedEvaluation.id)}
                                        >
                                          Công bố kết quả
                                        </Button>
                                      )}
                                    </div>
                                  )}
                                </TabsContent>
                                
                                <TabsContent value="rubric" className="space-y-4">
                                  <Card>
                                    <CardHeader>
                                      <CardTitle>Rubric đánh giá</CardTitle>
                                      <CardDescription>{selectedEvaluation.rubricUsed}</CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                      <div className="space-y-4">
                                        {evaluationCriteria.map(criteria => (
                                          <div key={criteria.id} className="border rounded-lg p-4">
                                            <h4 className="font-medium mb-2">{criteria.name} ({criteria.weight}%)</h4>
                                            <p className="text-sm text-muted-foreground mb-2">{criteria.description}</p>
                                            <div className="grid grid-cols-5 gap-2 text-xs">
                                              <div className="text-center font-medium">Xuất sắc (9-10)</div>
                                              <div className="text-center font-medium">Tốt (7-8)</div>
                                              <div className="text-center font-medium">Khá (5-6)</div>
                                              <div className="text-center font-medium">Trung bình (3-4)</div>
                                              <div className="text-center font-medium">Yếu (0-2)</div>
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    </CardContent>
                                  </Card>
                                </TabsContent>
                                
                                <TabsContent value="history" className="space-y-4">
                                  <Card>
                                    <CardHeader>
                                      <CardTitle className="flex items-center">
                                        <History className="size-5 mr-2" />
                                        Lịch sử đánh giá
                                      </CardTitle>
                                      <CardDescription>
                                        Theo dõi tất cả các thay đổi và hoạt động của đánh giá này
                                      </CardDescription>
                                    </CardHeader>
                                    <CardContent>
                                      <div className="space-y-4">
                                        {selectedEvaluation.history.map((entry, index) => (
                                          <div key={entry.id} className="flex items-start space-x-4 pb-4 border-b last:border-b-0">
                                            <div className={`mt-1 size-2 rounded-full ${
                                              entry.action.includes('Công bố') ? 'bg-purple-500' :
                                              entry.action.includes('Hoàn thành') ? 'bg-green-500' :
                                              entry.action.includes('Bắt đầu') ? 'bg-blue-500' :
                                              'bg-gray-500'
                                            }`} />
                                            <div className="flex-1 min-w-0">
                                              <div className="flex items-center justify-between">
                                                <p className="text-sm font-medium">{entry.action}</p>
                                                <span className="text-xs text-muted-foreground">
                                                  {new Date(entry.date).toLocaleDateString('vi-VN')}
                                                </span>
                                              </div>
                                              <p className="text-sm text-muted-foreground">{entry.details}</p>
                                              <p className="text-xs text-muted-foreground mt-1">
                                                Thực hiện bởi: {entry.user}
                                              </p>
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    </CardContent>
                                  </Card>
                                </TabsContent>
                              </Tabs>
                            )}
                          </DialogContent>
                        </Dialog>
                        {userRole === 'teacher' && evaluation.status === 'completed' && !evaluation.isPublic && (
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handlePublishEvaluation(evaluation.id)}
                          >
                            <Award className="size-4 mr-2" />
                            Công bố
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* Groups Near Deadline */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingDown className="size-5 mr-2 text-red-500" />
                Nhóm chưa nộp báo cáo gần hết hạn
              </CardTitle>
              <CardDescription>Các nhóm cần chú ý đặc bi��t do sắp hết hạn nộp báo cáo</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {groupsNearDeadline.map((group, index) => (
                  <div key={index} className={`p-4 rounded-lg border-l-4 ${
                    group.daysLeft <= 3 ? 'border-red-500 bg-red-50' :
                    group.daysLeft <= 5 ? 'border-yellow-500 bg-yellow-50' :
                    'border-orange-500 bg-orange-50'
                  }`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">{group.group}</h4>
                        <p className="text-sm text-muted-foreground">{group.project}</p>
                        <div className="flex items-center mt-2 space-x-4">
                          <Badge variant={group.daysLeft <= 3 ? 'destructive' : 'secondary'} className="text-xs">
                            Còn {group.daysLeft} ngày
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            Hạn: {new Date(group.deadline).toLocaleDateString('vi-VN')}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant={group.daysLeft <= 3 ? 'destructive' : 'secondary'}>
                          {group.daysLeft <= 3 ? 'Rất gấp' : 'Chưa nộp'}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Evaluation Progress */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Tiến độ đánh giá</CardTitle>
                <CardDescription>Tỷ lệ hoàn thành các đánh giá</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Đã hoàn thành</span>
                      <span>{Math.round((evaluations.filter(e => e.status === 'completed' || e.status === 'published').length / evaluations.length) * 100)}%</span>
                    </div>
                    <Progress value={(evaluations.filter(e => e.status === 'completed' || e.status === 'published').length / evaluations.length) * 100} />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Đang thực hiện</span>
                      <span>{Math.round((evaluations.filter(e => e.status === 'in-progress').length / evaluations.length) * 100)}%</span>
                    </div>
                    <Progress value={(evaluations.filter(e => e.status === 'in-progress').length / evaluations.length) * 100} className="[&>div]:bg-blue-500" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Chờ đánh giá</span>
                      <span>{Math.round((evaluations.filter(e => e.status === 'pending').length / evaluations.length) * 100)}%</span>
                    </div>
                    <Progress value={(evaluations.filter(e => e.status === 'pending').length / evaluations.length) * 100} className="[&>div]:bg-yellow-500" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Phân bố điểm số</CardTitle>
                <CardDescription>Thống kê điểm đánh giá</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { range: 'Xuất sắc (8.5-10)', count: evaluations.filter(e => e.overallScore && e.overallScore >= 8.5).length, color: 'bg-green-500' },
                    { range: 'Tốt (7-8.4)', count: evaluations.filter(e => e.overallScore && e.overallScore >= 7 && e.overallScore < 8.5).length, color: 'bg-blue-500' },
                    { range: 'Khá (5.5-6.9)', count: evaluations.filter(e => e.overallScore && e.overallScore >= 5.5 && e.overallScore < 7).length, color: 'bg-yellow-500' },
                    { range: 'Trung bình (<5.5)', count: evaluations.filter(e => e.overallScore && e.overallScore < 5.5).length, color: 'bg-red-500' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded ${item.color}`} />
                        <span className="text-sm">{item.range}</span>
                      </div>
                      <span className="font-medium">{item.count}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Empty State */}
      {filteredEvaluations.length === 0 && (
        <div className="text-center py-12">
          <FileText className="size-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">Không có đánh giá nào</h3>
          <p className="text-muted-foreground">
            {searchQuery ? 'Không tìm thấy đánh giá phù hợp với bộ lọc.' : 'Chưa có đánh giá nào được tạo.'}
          </p>
        </div>
      )}
    </div>
  );
}
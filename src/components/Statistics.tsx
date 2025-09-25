import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  BookOpen, 
  Calendar, 
  Download, 
  Filter,
  Clock,
  CheckCircle,
  AlertTriangle,
  Target,
  Award,
  Building2,
  GraduationCap
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, PieChart, Pie, Cell, Area, AreaChart } from 'recharts';
import { toast } from "sonner@2.0.3";

// Mock data for statistics
const systemOverviewData = {
  totalUsers: 1247,
  totalTopics: 156,
  activeProjects: 89,
  completedProjects: 67,
  totalGroups: 312,
  averageProgress: 67
};

const userDistribution = [
  { name: 'Sinh viên', value: 892, color: '#3b82f6' },
  { name: 'Giảng viên', value: 245, color: '#10b981' },
  { name: 'Doanh nghiệp', value: 78, color: '#f59e0b' },
  { name: 'Quản trị viên', value: 32, color: '#8b5cf6' }
];

const projectStatusData = [
  { name: 'Đang thực hiện', value: 45, color: '#3b82f6' },
  { name: 'Hoàn thành', value: 30, color: '#10b981' },
  { name: 'Tạm dừng', value: 15, color: '#f59e0b' },
  { name: 'Hủy bỏ', value: 10, color: '#ef4444' }
];

const monthlyTrendData = [
  { month: 'T1', projects: 12, users: 1150, completion: 85 },
  { month: 'T2', projects: 18, users: 1180, completion: 78 },
  { month: 'T3', projects: 25, users: 1200, completion: 82 },
  { month: 'T4', projects: 32, users: 1220, completion: 89 },
  { month: 'T5', projects: 28, users: 1247, completion: 92 }
];

const categoryDistribution = [
  { category: 'AI/Machine Learning', count: 45, percentage: 28.8 },
  { category: 'Web Development', count: 38, percentage: 24.4 },
  { category: 'Mobile Apps', count: 32, percentage: 20.5 },
  { category: 'IoT', count: 22, percentage: 14.1 },
  { category: 'Blockchain', count: 12, percentage: 7.7 },
  { category: 'Khác', count: 7, percentage: 4.5 }
];

const performanceMetrics = [
  { metric: 'Tỷ lệ hoàn thành đúng hạn', value: 87, target: 90, status: 'warning' },
  { metric: 'Tỷ lệ sinh viên tham gia', value: 92, target: 85, status: 'good' },
  { metric: 'Điểm đánh giá trung bình', value: 4.2, target: 4.0, status: 'good' },
  { metric: 'Tỷ lệ dự án chất lượng cao', value: 78, target: 80, status: 'warning' }
];

const topSupervisors = [
  { name: 'PGS.TS. Nguyễn Văn A', projects: 12, avgRating: 4.8, students: 28 },
  { name: 'TS. Trần Thị B', projects: 10, avgRating: 4.6, students: 24 },
  { name: 'ThS. Lê Văn C', projects: 8, avgRating: 4.5, students: 20 },
  { name: 'TS. Phạm Minh D', projects: 7, avgRating: 4.4, students: 18 },
  { name: 'PGS. Hoàng Thị E', projects: 6, avgRating: 4.3, students: 16 }
];

const departmentStats = [
  { department: 'Công nghệ Thông tin', projects: 89, students: 312, completion: 85 },
  { department: 'Khoa học Máy tính', projects: 45, students: 187, completion: 88 },
  { department: 'Kỹ thuật Phần mềm', projects: 32, students: 145, completion: 82 },
  { department: 'An toàn Thông tin', projects: 28, students: 98, completion: 90 }
];

export function Statistics() {
  const [timeRange, setTimeRange] = useState('current-year');
  const [selectedMetric, setSelectedMetric] = useState('all');

  const handleExportData = () => {
    toast.success('Xuất dữ liệu thống kê thành công');
  };

  const handleGenerateReport = () => {
    toast.success('Đang tạo báo cáo thống kê...');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      case 'critical': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Thống kê hệ thống</h1>
          <p className="text-muted-foreground mt-1">
            Tổng quan và phân tích dữ liệu toàn hệ thống
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Khoảng thời gian" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="current-month">Tháng này</SelectItem>
              <SelectItem value="current-quarter">Quý này</SelectItem>
              <SelectItem value="current-year">Năm này</SelectItem>
              <SelectItem value="all-time">Tất cả</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={handleExportData}>
            <Download className="size-4 mr-2" />
            Xuất dữ liệu
          </Button>
          <Button onClick={handleGenerateReport}>
            <BarChart3 className="size-4 mr-2" />
            Tạo báo cáo
          </Button>
        </div>
      </div>

      {/* System Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Users className="size-5 text-blue-500" />
                <div>
                  <p className="text-sm text-muted-foreground">Tổng người dùng</p>
                  <p className="text-2xl font-bold">{systemOverviewData.totalUsers.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <BookOpen className="size-5 text-green-500" />
                <div>
                  <p className="text-sm text-muted-foreground">Tổng đề tài</p>
                  <p className="text-2xl font-bold">{systemOverviewData.totalTopics}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Target className="size-5 text-orange-500" />
                <div>
                  <p className="text-sm text-muted-foreground">Dự án hoạt động</p>
                  <p className="text-2xl font-bold">{systemOverviewData.activeProjects}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <CheckCircle className="size-5 text-purple-500" />
                <div>
                  <p className="text-sm text-muted-foreground">Dự án hoàn thành</p>
                  <p className="text-2xl font-bold">{systemOverviewData.completedProjects}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Users className="size-5 text-red-500" />
                <div>
                  <p className="text-sm text-muted-foreground">Tổng nhóm</p>
                  <p className="text-2xl font-bold">{systemOverviewData.totalGroups}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <TrendingUp className="size-5 text-teal-500" />
                <div>
                  <p className="text-sm text-muted-foreground">Tiến độ TB</p>
                  <p className="text-2xl font-bold">{systemOverviewData.averageProgress}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="trends">Xu hướng</TabsTrigger>
          <TabsTrigger value="performance">Hiệu suất</TabsTrigger>
          <TabsTrigger value="departments">Khoa/Bộ môn</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* User Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Phân bố người dùng</CardTitle>
                <CardDescription>Số lượng người dùng theo vai trò</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={userDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {userDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Project Status */}
            <Card>
              <CardHeader>
                <CardTitle>Trạng thái dự án</CardTitle>
                <CardDescription>Phân bố trạng thái các dự án</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={projectStatusData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    >
                      {projectStatusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Category Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Phân bố theo danh mục</CardTitle>
              <CardDescription>Số lượng dự án theo từng danh mục</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {categoryDistribution.map((category, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 flex-1">
                      <span className="text-sm font-medium w-40">{category.category}</span>
                      <Progress value={category.percentage} className="flex-1 h-2" />
                      <span className="text-sm text-muted-foreground w-12">{category.percentage}%</span>
                    </div>
                    <Badge variant="secondary" className="ml-4">{category.count}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          {/* Monthly Trends */}
          <Card>
            <CardHeader>
              <CardTitle>Xu hướng theo tháng</CardTitle>
              <CardDescription>Biến động các chỉ số theo thời gian</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={monthlyTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="projects" stackId="1" stroke="#3b82f6" fill="#3b82f6" name="Dự án mới" />
                  <Area type="monotone" dataKey="completion" stackId="2" stroke="#10b981" fill="#10b981" name="Tỷ lệ hoàn thành" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {performanceMetrics.map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium">{metric.metric}</h4>
                        <Badge variant={metric.status === 'good' ? 'default' : 'secondary'}>
                          {metric.status === 'good' ? 'Đạt mục tiêu' : 'Cần cải thiện'}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Hiện tại</span>
                          <span className={`font-medium ${getStatusColor(metric.status)}`}>
                            {metric.metric.includes('Điểm') ? metric.value : `${metric.value}%`}
                          </span>
                        </div>
                        <Progress 
                          value={metric.metric.includes('Điểm') ? (metric.value / 5) * 100 : metric.value} 
                          className="h-2" 
                        />
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>Mục tiêu: {metric.metric.includes('Điểm') ? metric.target : `${metric.target}%`}</span>
                          <span>
                            {metric.value > metric.target ? '+' : ''}
                            {metric.metric.includes('Điểm') 
                              ? (metric.value - metric.target).toFixed(1)
                              : `${metric.value - metric.target}%`
                            }
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Top Supervisors */}
          <Card>
            <CardHeader>
              <CardTitle>Giảng viên hướng dẫn xuất sắc</CardTitle>
              <CardDescription>Top 5 giảng viên có hiệu suất cao nhất</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topSupervisors.map((supervisor, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="size-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium">{supervisor.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {supervisor.projects} dự án • {supervisor.students} sinh viên
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary">⭐ {supervisor.avgRating}</Badge>
                      <Award className="size-4 text-yellow-500" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="departments" className="space-y-6">
          {/* Department Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {departmentStats.map((dept, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Building2 className="size-5" />
                      <span>{dept.department}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="text-2xl font-bold text-blue-600">{dept.projects}</p>
                          <p className="text-xs text-muted-foreground">Dự án</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-green-600">{dept.students}</p>
                          <p className="text-xs text-muted-foreground">Sinh viên</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-purple-600">{dept.completion}%</p>
                          <p className="text-xs text-muted-foreground">Hoàn thành</p>
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span>Tỷ lệ thành công</span>
                          <span>{dept.completion}%</span>
                        </div>
                        <Progress value={dept.completion} className="h-2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Department Comparison Chart */}
          <Card>
            <CardHeader>
              <CardTitle>So sánh hiệu suất các khoa</CardTitle>
              <CardDescription>Biểu đồ so sánh số lượng dự án và tỷ lệ hoàn thành</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={departmentStats}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="department" angle={-45} textAnchor="end" height={100} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="projects" fill="#3b82f6" name="Số dự án" />
                  <Bar dataKey="completion" fill="#10b981" name="Tỷ lệ hoàn thành (%)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
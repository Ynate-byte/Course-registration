import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Download, 
  Calendar, 
  Filter,
  TrendingUp,
  Users,
  BookOpen,
  Award,
  Clock,
  CheckCircle,
  AlertTriangle,
  BarChart3,
  PieChart,
  FileText,
  Building
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  PieChart as RechartsPC, 
  Pie, 
  Cell,
  Area,
  AreaChart,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis
} from 'recharts';

const monthlyData = [
  { month: 'T1', topics: 45, completed: 38, students: 120 },
  { month: 'T2', topics: 52, completed: 41, students: 135 },
  { month: 'T3', topics: 48, completed: 45, students: 128 },
  { month: 'T4', topics: 61, completed: 48, students: 145 },
  { month: 'T5', topics: 55, completed: 52, students: 142 },
  { month: 'T6', topics: 67, completed: 59, students: 158 },
];

const departmentData = [
  { name: 'CNTT', value: 45, color: '#8884d8' },
  { name: 'Điện tử', value: 32, color: '#82ca9d' },
  { name: 'Cơ khí', value: 28, color: '#ffc658' },
  { name: 'Kinh tế', value: 22, color: '#ff7300' },
  { name: 'Ngoại ngữ', value: 18, color: '#00ff88' },
];

const gradeDistribution = [
  { grade: '9.0-10', count: 15, percentage: 12 },
  { grade: '8.0-8.9', count: 35, percentage: 28 },
  { grade: '7.0-7.9', count: 45, percentage: 36 },
  { grade: '6.0-6.9', count: 20, percentage: 16 },
  { grade: '5.0-5.9', count: 8, percentage: 6 },
  { grade: '<5.0', count: 2, percentage: 2 },
];

const skillsData = [
  { skill: 'Frontend', frequency: 85 },
  { skill: 'Backend', frequency: 75 },
  { skill: 'Database', frequency: 90 },
  { skill: 'Mobile', frequency: 45 },
  { skill: 'AI/ML', frequency: 35 },
  { skill: 'DevOps', frequency: 25 },
];

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#00ff88'];

export function ReportsAnalytics({ userRole }: { userRole: 'student' | 'teacher' | 'admin' | 'company' }) {
  const [selectedPeriod, setSelectedPeriod] = useState('semester');
  const [selectedYear, setSelectedYear] = useState('2024');

  const StatCard = ({ icon: Icon, title, value, change, color = 'primary' }: {
    icon: any;
    title: string;
    value: string;
    change?: string;
    color?: string;
  }) => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className={`size-4 text-${color}`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {change && (
          <p className="text-xs text-muted-foreground">
            {change.startsWith('+') ? (
              <span className="text-green-600">{change}</span>
            ) : (
              <span className="text-red-600">{change}</span>
            )} so với kỳ trước
          </p>
        )}
      </CardContent>
    </Card>
  );

  const renderOverview = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={BookOpen}
          title="Tổng đề tài"
          value="435"
          change="+12%"
        />
        <StatCard
          icon={Users}
          title="Sinh viên tham gia"
          value="1,247"
          change="+8%"
        />
        <StatCard
          icon={CheckCircle} 
          title="Tỷ lệ hoàn thành"
          value="92%"
          change="+3%"
        />
        <StatCard
          icon={Award}
          title="Điểm trung bình"
          value="8.2"
          change="+0.3"
        />
      </div>

      {/* Charts */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Xu hướng theo tháng</CardTitle>
            <CardDescription>Số lượng đề tài và tỷ lệ hoàn thành</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="topics" stackId="1" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                <Area type="monotone" dataKey="completed" stackId="1" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Phân bố theo khoa</CardTitle>
            <CardDescription>Số lượng đề tài theo từng khoa</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPC>
                <Pie
                  data={departmentData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {departmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </RechartsPC>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Phân bố điểm số</CardTitle>
          <CardDescription>Thống kê điểm số đồ án tốt nghiệp</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={gradeDistribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="grade" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </motion.div>
  );

  const renderStudentProgress = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          icon={TrendingUp}
          title="Tiến độ trung bình"
          value="78%"
          change="+5%"
        />
        <StatCard
          icon={Clock}
          title="Thời gian trung bình"
          value="4.2 tháng"
          change="-0.3"
        />
        <StatCard
          icon={AlertTriangle}
          title="Sinh viên cần hỗ trợ"
          value="23"
          change="-12%"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Kỹ năng được phát triển</CardTitle>
            <CardDescription>Top kỹ năng trong các đồ án</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={skillsData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="skill" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar name="Tần suất" dataKey="frequency" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Trạng thái tiến độ</CardTitle>
            <CardDescription>Phân loại sinh viên theo tiến độ</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { status: 'Đúng tiến độ', count: 145, percentage: 68, color: 'bg-green-500' },
                { status: 'Chậm nhẹ', count: 48, percentage: 22, color: 'bg-yellow-500' },
                { status: 'Chậm nhiều', count: 18, percentage: 8, color: 'bg-orange-500' },
                { status: 'Rủi ro cao', count: 4, percentage: 2, color: 'bg-red-500' },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`size-3 rounded-full ${item.color}`} />
                    <span className="text-sm font-medium">{item.status}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">{item.count} SV</span>
                    <Badge variant="secondary">{item.percentage}%</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );

  const renderTeacherWorkload = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard
          icon={Users}
          title="Giảng viên tham gia"
          value="89"
          change="+7%"
        />
        <StatCard
          icon={BookOpen}
          title="Đề tài/GV trung bình"
          value="4.9"
          change="+0.3"
        />
        <StatCard
          icon={Users}
          title="SV/GV trung bình"
          value="14.0"
          change="+1.2"
        />
        <StatCard
          icon={Award}
          title="Điểm đánh giá GV"
          value="4.6/5"
          change="+0.1"
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Phân bố tải lượng giảng viên</CardTitle>
          <CardDescription>Số lượng sinh viên hướng dẫn theo từng giảng viên</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { name: 'PGS.TS. Nguyễn Văn A', students: 18, max: 20, efficiency: 95 },
              { name: 'TS. Trần Thị B', students: 15, max: 18, efficiency: 88 },
              { name: 'ThS. Lê Văn C', students: 12, max: 15, efficiency: 92 },
              { name: 'TS. Phạm Thị D', students: 20, max: 20, efficiency: 85 },
              { name: 'ThS. Hoàng Văn E', students: 8, max: 15, efficiency: 90 },
            ].map((teacher, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">{teacher.name}</h4>
                  <Badge variant={teacher.students >= teacher.max ? 'destructive' : 'secondary'}>
                    {teacher.students}/{teacher.max} SV
                  </Badge>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div 
                    className={`h-2 rounded-full ${
                      teacher.students >= teacher.max ? 'bg-red-500' :
                      teacher.students >= teacher.max * 0.8 ? 'bg-yellow-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${(teacher.students / teacher.max) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Hiệu quả: {teacher.efficiency}%</span>
                  <span>{Math.round((teacher.students / teacher.max) * 100)}% tải lượng</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  const renderCompanyCollaboration = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard
          icon={Building}
          title="Doanh nghiệp tham gia"
          value="24"
          change="+5"
        />
        <StatCard
          icon={BookOpen}
          title="Đề tài từ DN"
          value="87"
          change="+23%"
        />
        <StatCard
          icon={Users}
          title="SV tham gia DN"
          value="156"
          change="+28%"
        />
        <StatCard
          icon={Award}
          title="Tỷ lệ thành công"
          value="89%"
          change="+4%"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top doanh nghiệp đối tác</CardTitle>
            <CardDescription>Theo số lượng đề tài và sinh viên</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'FPT Software', topics: 12, students: 24, rating: 4.8 },
                { name: 'Viettel', topics: 8, students: 16, rating: 4.6 },
                { name: 'VNPT', topics: 6, students: 12, rating: 4.7 },
                { name: 'CMC Corp', topics: 5, students: 10, rating: 4.5 },
                { name: 'TMA Solutions', topics: 4, students: 8, rating: 4.9 },
              ].map((company, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{company.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {company.topics} đề tài • {company.students} sinh viên
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <div 
                          key={i}
                          className={`size-3 rounded-full ${
                            i < Math.floor(company.rating) ? 'bg-yellow-400' : 'bg-gray-200'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{company.rating}/5</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Lĩnh vực hợp tác</CardTitle>
            <CardDescription>Phân bố theo ngành nghề</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={[
                { field: 'FinTech', count: 15 },
                { field: 'E-commerce', count: 12 },
                { field: 'Healthcare', count: 8 },
                { field: 'Education', count: 6 },
                { field: 'IoT', count: 4 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="field" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Báo cáo & Thống kê</h1>
          <p className="text-muted-foreground">Phân tích dữ liệu và xu hướng hệ thống</p>
        </div>

        <div className="flex space-x-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="semester">Học kỳ này</SelectItem>
              <SelectItem value="year">Năm học</SelectItem>
              <SelectItem value="quarter">Quý</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2023">2023</SelectItem>
              <SelectItem value="2022">2022</SelectItem>
            </SelectContent>
          </Select>

          <Button>
            <Download className="size-4 mr-2" />
            Xuất báo cáo
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Tổng quan</TabsTrigger>
          <TabsTrigger value="students">Sinh viên</TabsTrigger>
          <TabsTrigger value="teachers">Giảng viên</TabsTrigger>
          <TabsTrigger value="companies">Doanh nghiệp</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          {renderOverview()}
        </TabsContent>

        <TabsContent value="students">
          {renderStudentProgress()}
        </TabsContent>

        <TabsContent value="teachers">
          {renderTeacherWorkload()}
        </TabsContent>

        <TabsContent value="companies">
          {renderCompanyCollaboration()}
        </TabsContent>
      </Tabs>
    </div>
  );
}
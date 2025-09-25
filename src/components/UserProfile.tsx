import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Book,
  Award,
  Edit,
  Save,
  X,
  Camera,
  Shield,
  GraduationCap,
  Building
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { useAuth } from './AuthContext';
import { toast } from "sonner@2.0.3";

interface UserProfileData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    dateOfBirth: string;
    bio: string;
    avatar?: string;
  };
  academicInfo: {
    studentId?: string;
    major?: string;
    year?: string;
    gpa?: number;
    department?: string;
    position?: string;
    company?: string;
    expertise?: string[];
  };
  statistics: {
    projectsCompleted: number;
    averageGrade: number;
    mentorshipHours?: number;
    studentsSupervised?: number;
    projectsSponsored?: number;
  };
  achievements: {
    id: string;
    title: string;
    description: string;
    date: string;
    type: 'academic' | 'project' | 'research' | 'award';
  }[];
}

const mockUserData: Record<string, UserProfileData> = {
  student: {
    personalInfo: {
      fullName: 'Nguyễn Văn An',
      email: 'student@edu.vn',
      phone: '0123456789',
      address: 'Hà Nội, Việt Nam',
      dateOfBirth: '2000-05-15',
      bio: 'Sinh viên năm 4 chuyên ngành Công nghệ thông tin, đam mê phát triển ứng dụng web và AI.'
    },
    academicInfo: {
      studentId: '20200001',
      major: 'Công nghệ thông tin',
      year: 'Năm 4',
      gpa: 3.75,
      expertise: ['React', 'Node.js', 'Python', 'Machine Learning']
    },
    statistics: {
      projectsCompleted: 8,
      averageGrade: 8.2
    },
    achievements: [
      {
        id: '1',
        title: 'Giải nhất Hackathon 2023',
        description: 'Dự án "Smart Campus" giành giải nhất cuộc thi Hackathon cấp trường',
        date: '2023-12-15',
        type: 'award'
      },
      {
        id: '2',
        title: 'Hoàn thành khóa học AI',
        description: 'Hoàn thành khóa học Machine Learning với điểm số xuất sắc',
        date: '2023-10-20',
        type: 'academic'
      }
    ]
  },
  teacher: {
    personalInfo: {
      fullName: 'TS. Trần Thị Mai',
      email: 'teacher@edu.vn',
      phone: '0987654321',
      address: 'Hà Nội, Việt Nam',
      dateOfBirth: '1985-08-20',
      bio: 'Tiến sĩ Khoa học máy tính với 15 năm kinh nghiệm giảng dạy và nghiên cứu trong lĩnh vực AI và Data Science.'
    },
    academicInfo: {
      department: 'Khoa Công nghệ thông tin',
      position: 'Phó giáo sư',
      expertise: ['Artificial Intelligence', 'Machine Learning', 'Data Science', 'Computer Vision']
    },
    statistics: {
      projectsCompleted: 45,
      averageGrade: 8.8,
      mentorshipHours: 1200,
      studentsSupervised: 120
    },
    achievements: [
      {
        id: '1',
        title: 'Giải thưởng Giảng viên xuất sắc 2023',
        description: 'Được trao giải thưởng giảng viên xuất sắc cấp trường năm 2023',
        date: '2023-11-30',
        type: 'award'
      },
      {
        id: '2',
        title: 'Công bố nghiên cứu quốc tế',
        description: 'Công bố 3 bài báo khoa học trên tạp chí quốc tế về AI',
        date: '2023-09-10',
        type: 'research'
      }
    ]
  },
  admin: {
    personalInfo: {
      fullName: 'Nguyễn Quản Trị',
      email: 'admin@edu.vn',
      phone: '0999888777',
      address: 'Hà Nội, Việt Nam',
      dateOfBirth: '1980-03-10',
      bio: 'Quản trị viên hệ thống với kinh nghiệm quản lý và vận hành các hệ thống giáo dục.'
    },
    academicInfo: {
      department: 'Phòng Đào tạo',
      position: 'Trưởng phòng',
      expertise: ['System Administration', 'Database Management', 'Project Management']
    },
    statistics: {
      projectsCompleted: 25,
      averageGrade: 9.0
    },
    achievements: [
      {
        id: '1',
        title: 'Triển khai hệ thống thành công',
        description: 'Triển khai thành công hệ thống quản lý đồ án cho toàn trường',
        date: '2023-08-15',
        type: 'project'
      }
    ]
  },
  company: {
    personalInfo: {
      fullName: 'Công ty ABC Tech',
      email: 'company@tech.com',
      phone: '0246789123',
      address: 'Hồ Chí Minh, Việt Nam',
      dateOfBirth: '2010-01-01',
      bio: 'Công ty công nghệ hàng đầu chuyên phát triển các giải pháp AI và IoT cho doanh nghiệp.'
    },
    academicInfo: {
      company: 'ABC Tech Solutions',
      position: 'Đối tác doanh nghiệp',
      expertise: ['AI Solutions', 'IoT Development', 'Cloud Computing', 'Mobile Apps']
    },
    statistics: {
      projectsCompleted: 15,
      averageGrade: 8.5,
      projectsSponsored: 30
    },
    achievements: [
      {
        id: '1',
        title: 'Đối tác chiến lược 2023',
        description: 'Trở thành đối tác chiến lược của trường trong lĩnh vực đào tạo thực tế',
        date: '2023-06-20',
        type: 'award'
      }
    ]
  }
};

export function UserProfile() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState<UserProfileData>(
    mockUserData[user?.role || 'student']
  );
  const [editData, setEditData] = useState(profileData.personalInfo);

  const roleIcons = {
    student: User,
    teacher: GraduationCap,
    admin: Shield,
    company: Building
  };

  const roleLabels = {
    student: 'Sinh viên',
    teacher: 'Giảng viên',
    admin: 'Quản trị viên',
    company: 'Doanh nghiệp'
  };

  const roleColors = {
    student: 'bg-blue-100 text-blue-800',
    teacher: 'bg-green-100 text-green-800',
    admin: 'bg-purple-100 text-purple-800',
    company: 'bg-orange-100 text-orange-800'
  };

  const getAchievementIcon = (type: string) => {
    switch (type) {
      case 'award': return '🏆';
      case 'academic': return '🎓';
      case 'research': return '🔬';
      case 'project': return '💼';
      default: return '⭐';
    }
  };

  const handleSave = () => {
    setProfileData(prev => ({
      ...prev,
      personalInfo: editData
    }));
    setIsEditing(false);
    toast.success("Đã cập nhật thông tin cá nhân");
  };

  const handleCancel = () => {
    setEditData(profileData.personalInfo);
    setIsEditing(false);
  };

  const IconComponent = user ? roleIcons[user.role] : User;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Hồ sơ cá nhân</h1>
          <p className="text-muted-foreground">
            Quản lý thông tin cá nhân và cài đặt tài khoản
          </p>
        </div>
        <Button
          variant={isEditing ? "destructive" : "outline"}
          onClick={isEditing ? handleCancel : () => setIsEditing(true)}
        >
          {isEditing ? <X className="size-4 mr-2" /> : <Edit className="size-4 mr-2" />}
          {isEditing ? 'Hủy' : 'Chỉnh sửa'}
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Profile Overview */}
        <Card className="md:col-span-1">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="relative">
                <Avatar className="size-24">
                  <AvatarImage src={profileData.personalInfo.avatar} />
                  <AvatarFallback className="text-xl">
                    {profileData.personalInfo.fullName.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                {isEditing && (
                  <Button
                    size="sm"
                    className="absolute -bottom-2 -right-2 rounded-full size-8 p-0"
                  >
                    <Camera className="size-4" />
                  </Button>
                )}
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-semibold">
                  {profileData.personalInfo.fullName}
                </h3>
                <div className="flex items-center justify-center gap-2">
                  <IconComponent className="size-4" />
                  <Badge className={user ? roleColors[user.role] : ''}>
                    {user ? roleLabels[user.role] : 'Unknown'}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {profileData.personalInfo.email}
                </p>
              </div>

              <Separator />

              <div className="w-full space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span>Tiến độ năm học</span>
                  <span className="font-medium">75%</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Details */}
        <div className="md:col-span-2">
          <Tabs defaultValue="personal" className="space-y-4">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="personal">Cá nhân</TabsTrigger>
              <TabsTrigger value="academic">Học thuật</TabsTrigger>
              <TabsTrigger value="statistics">Thống kê</TabsTrigger>
              <TabsTrigger value="achievements">Thành tích</TabsTrigger>
            </TabsList>

            <TabsContent value="personal">
              <Card>
                <CardHeader>
                  <CardTitle>Thông tin cá nhân</CardTitle>
                  <CardDescription>
                    Cập nhật thông tin cá nhân của bạn
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <Label>Họ và tên</Label>
                      {isEditing ? (
                        <Input
                          value={editData.fullName}
                          onChange={(e) => setEditData(prev => ({ ...prev, fullName: e.target.value }))}
                        />
                      ) : (
                        <div className="flex items-center mt-2">
                          <User className="size-4 mr-2 text-muted-foreground" />
                          {profileData.personalInfo.fullName}
                        </div>
                      )}
                    </div>

                    <div>
                      <Label>Email</Label>
                      {isEditing ? (
                        <Input
                          value={editData.email}
                          onChange={(e) => setEditData(prev => ({ ...prev, email: e.target.value }))}
                        />
                      ) : (
                        <div className="flex items-center mt-2">
                          <Mail className="size-4 mr-2 text-muted-foreground" />
                          {profileData.personalInfo.email}
                        </div>
                      )}
                    </div>

                    <div>
                      <Label>Số điện thoại</Label>
                      {isEditing ? (
                        <Input
                          value={editData.phone}
                          onChange={(e) => setEditData(prev => ({ ...prev, phone: e.target.value }))}
                        />
                      ) : (
                        <div className="flex items-center mt-2">
                          <Phone className="size-4 mr-2 text-muted-foreground" />
                          {profileData.personalInfo.phone}
                        </div>
                      )}
                    </div>

                    <div>
                      <Label>Địa chỉ</Label>
                      {isEditing ? (
                        <Input
                          value={editData.address}
                          onChange={(e) => setEditData(prev => ({ ...prev, address: e.target.value }))}
                        />
                      ) : (
                        <div className="flex items-center mt-2">
                          <MapPin className="size-4 mr-2 text-muted-foreground" />
                          {profileData.personalInfo.address}
                        </div>
                      )}
                    </div>

                    <div>
                      <Label>Ngày sinh</Label>
                      {isEditing ? (
                        <Input
                          type="date"
                          value={editData.dateOfBirth}
                          onChange={(e) => setEditData(prev => ({ ...prev, dateOfBirth: e.target.value }))}
                        />
                      ) : (
                        <div className="flex items-center mt-2">
                          <Calendar className="size-4 mr-2 text-muted-foreground" />
                          {new Date(profileData.personalInfo.dateOfBirth).toLocaleDateString('vi-VN')}
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label>Giới thiệu bản thân</Label>
                    {isEditing ? (
                      <Textarea
                        value={editData.bio}
                        onChange={(e) => setEditData(prev => ({ ...prev, bio: e.target.value }))}
                        rows={4}
                      />
                    ) : (
                      <div className="mt-2 p-3 bg-muted rounded-md">
                        {profileData.personalInfo.bio}
                      </div>
                    )}
                  </div>

                  {isEditing && (
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" onClick={handleCancel}>
                        Hủy
                      </Button>
                      <Button onClick={handleSave}>
                        <Save className="size-4 mr-2" />
                        Lưu thay đổi
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="academic">
              <Card>
                <CardHeader>
                  <CardTitle>Thông tin học thuật</CardTitle>
                  <CardDescription>
                    Thông tin về trình độ học vấn và chuyên môn
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    {profileData.academicInfo.studentId && (
                      <div>
                        <Label>Mã số sinh viên</Label>
                        <div className="mt-2 font-mono">
                          {profileData.academicInfo.studentId}
                        </div>
                      </div>
                    )}

                    {profileData.academicInfo.major && (
                      <div>
                        <Label>Chuyên ngành</Label>
                        <div className="mt-2">{profileData.academicInfo.major}</div>
                      </div>
                    )}

                    {profileData.academicInfo.department && (
                      <div>
                        <Label>Khoa/Phòng ban</Label>
                        <div className="mt-2">{profileData.academicInfo.department}</div>
                      </div>
                    )}

                    {profileData.academicInfo.position && (
                      <div>
                        <Label>Chức vụ</Label>
                        <div className="mt-2">{profileData.academicInfo.position}</div>
                      </div>
                    )}

                    {profileData.academicInfo.gpa && (
                      <div>
                        <Label>Điểm trung bình</Label>
                        <div className="mt-2 font-semibold">
                          {profileData.academicInfo.gpa}/4.0
                        </div>
                      </div>
                    )}
                  </div>

                  {profileData.academicInfo.expertise && (
                    <div>
                      <Label>Kỹ năng chuyên môn</Label>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {profileData.academicInfo.expertise.map((skill, index) => (
                          <Badge key={index} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="statistics">
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2">
                      <Book className="size-8 text-blue-600" />
                      <div>
                        <div className="text-2xl font-bold">
                          {profileData.statistics.projectsCompleted}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Dự án hoàn thành
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2">
                      <Award className="size-8 text-yellow-600" />
                      <div>
                        <div className="text-2xl font-bold">
                          {profileData.statistics.averageGrade.toFixed(1)}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Điểm trung bình
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {profileData.statistics.studentsSupervised && (
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-2">
                        <User className="size-8 text-green-600" />
                        <div>
                          <div className="text-2xl font-bold">
                            {profileData.statistics.studentsSupervised}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Sinh viên hướng dẫn
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {profileData.statistics.projectsSponsored && (
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-2">
                        <Building className="size-8 text-purple-600" />
                        <div>
                          <div className="text-2xl font-bold">
                            {profileData.statistics.projectsSponsored}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Dự án tài trợ
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            <TabsContent value="achievements">
              <div className="space-y-4">
                {profileData.achievements.map((achievement) => (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <Card>
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-4">
                          <div className="text-2xl">
                            {getAchievementIcon(achievement.type)}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium">{achievement.title}</h4>
                            <p className="text-sm text-muted-foreground mt-1">
                              {achievement.description}
                            </p>
                            <div className="flex items-center mt-2 text-xs text-muted-foreground">
                              <Calendar className="size-3 mr-1" />
                              {new Date(achievement.date).toLocaleDateString('vi-VN')}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
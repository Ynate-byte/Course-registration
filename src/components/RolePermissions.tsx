import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  User, 
  GraduationCap, 
  Shield, 
  Building,
  CheckCircle2,
  XCircle
} from 'lucide-react';

interface Permission {
  feature: string;
  description: string;
  student: boolean;
  teacher: boolean;
  admin: boolean;
  company: boolean;
}

const permissions: Permission[] = [
  {
    feature: 'Xem Dashboard',
    description: 'Truy cập trang tổng quan với thống kê cá nhân',
    student: true,
    teacher: true,
    admin: true,
    company: true
  },
  {
    feature: 'Đăng ký đề tài',
    description: 'Đăng ký tham gia đề tài từ ngân hàng đề tài',
    student: true,
    teacher: false,
    admin: false,
    company: false
  },
  {
    feature: 'Quản lý nhóm',
    description: 'Tạo/tham gia nhóm, mời thành viên, phân công công việc',
    student: true,
    teacher: false,
    admin: false,
    company: false
  },
  {
    feature: 'Báo cáo tuần',
    description: 'Viết và nộp báo cáo tiến độ hàng tuần',
    student: true,
    teacher: false,
    admin: false,
    company: false
  },
  {
    feature: 'Kanban Board',
    description: 'Quản lý công việc theo mô hình Kanban',
    student: true,
    teacher: true,
    admin: false,
    company: true
  },
  {
    feature: 'Nộp bài tập/đồ án',
    description: 'Upload file bài tập và đồ án cuối kỳ',
    student: true,
    teacher: false,
    admin: false,
    company: false
  },
  {
    feature: 'Tạo đề tài',
    description: 'Tạo mới đề tài trong ngân hàng đề tài',
    student: false,
    teacher: true,
    admin: false,
    company: true
  },
  {
    feature: 'Duyệt đăng ký sinh viên',
    description: 'Chấp nhận/từ chối đăng ký của sinh viên',
    student: false,
    teacher: true,
    admin: false,
    company: true
  },
  {
    feature: 'Đánh giá sinh viên',
    description: 'Chấm điểm theo rubric và đánh giá tiến độ',
    student: false,
    teacher: true,
    admin: false,
    company: true
  },
  {
    feature: 'Quản lý sinh viên hướng dẫn',
    description: 'Theo dõi danh sách sinh viên được phân công',
    student: false,
    teacher: true,
    admin: false,
    company: true
  },
  {
    feature: 'Xem báo cáo sinh viên',
    description: 'Đọc và phản hồi báo cáo tuần của sinh viên',
    student: false,
    teacher: true,
    admin: false,
    company: true
  },
  {
    feature: 'Duyệt đề tài',
    description: 'Phê duyệt đề tài mới từ giảng viên và doanh nghiệp',
    student: false,
    teacher: false,
    admin: true,
    company: false
  },
  {
    feature: 'Quản lý người dùng',
    description: 'Tạo/sửa/xóa tài khoản người dùng trong hệ thống',
    student: false,
    teacher: false,
    admin: true,
    company: false
  },
  {
    feature: 'Cài đặt hệ thống',
    description: 'Cấu hình tham số và quy trình của hệ thống',
    student: false,
    teacher: false,
    admin: true,
    company: false
  },
  {
    feature: 'Thống kê toàn hệ thống',
    description: 'Xem báo cáo thống kê tổng quan về tất cả hoạt động',
    student: false,
    teacher: false,
    admin: true,
    company: false
  },
  {
    feature: 'Quản lý kỳ học',
    description: 'Tạo kỳ học mới, thiết lập lịch trình',
    student: false,
    teacher: false,
    admin: true,
    company: false
  },
  {
    feature: 'Đăng đề tài doanh nghiệp',
    description: 'Đăng đề tài thực tế từ doanh nghiệp',
    student: false,
    teacher: false,
    admin: false,
    company: true
  },
  {
    feature: 'Theo dõi dự án',
    description: 'Giám sát tiến độ dự án do doanh nghiệp tài trợ',
    student: false,
    teacher: false,
    admin: false,
    company: true
  },
  {
    feature: 'Đánh giá dự án thực tế',
    description: 'Đánh giá kết quả dự án theo tiêu chuẩn doanh nghiệp',
    student: false,
    teacher: false,
    admin: false,
    company: true
  }
];

const roleInfo = [
  {
    role: 'student',
    name: 'Sinh viên',
    icon: User,
    color: 'bg-blue-100 text-blue-800',
    description: 'Thực hiện đồ án, tham gia nhóm, báo cáo tiến độ'
  },
  {
    role: 'teacher', 
    name: 'Giảng viên',
    icon: GraduationCap,
    color: 'bg-green-100 text-green-800',
    description: 'Hướng dẫn sinh viên, tạo đề tài, đánh giá kết quả'
  },
  {
    role: 'admin',
    name: 'Quản trị viên',
    icon: Shield,
    color: 'bg-purple-100 text-purple-800',
    description: 'Quản lý toàn hệ thống, duyệt đề tài, quản lý người dùng'
  },
  {
    role: 'company',
    name: 'Doanh nghiệp',
    icon: Building,
    color: 'bg-orange-100 text-orange-800',
    description: 'Cung cấp đề tài thực tế, theo dõi và đánh giá dự án'
  }
];

export function RolePermissions() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">Phân quyền hệ thống</h1>
        <p className="text-muted-foreground">
          Chi tiết quyền hạn và chức năng của từng vai trò trong hệ thống
        </p>
      </div>

      {/* Role Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {roleInfo.map((role) => {
          const IconComponent = role.icon;
          return (
            <Card key={role.role} className="text-center">
              <CardHeader className="pb-3">
                <div className="mx-auto mb-2 p-3 rounded-lg bg-primary/10">
                  <IconComponent className="size-6 text-primary" />
                </div>
                <CardTitle className="text-lg">{role.name}</CardTitle>
                <Badge className={role.color}>
                  {role.role}
                </Badge>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {role.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Permissions Matrix */}
      <Card>
        <CardHeader>
          <CardTitle>Ma trận phân quyền chi tiết</CardTitle>
          <CardDescription>
            Bảng so sánh quyền truy cập các chức năng theo từng vai trò
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3 font-medium">Chức năng</th>
                  <th className="text-center p-3 font-medium">
                    <div className="flex items-center justify-center space-x-2">
                      <User className="size-4" />
                      <span>Sinh viên</span>
                    </div>
                  </th>
                  <th className="text-center p-3 font-medium">
                    <div className="flex items-center justify-center space-x-2">
                      <GraduationCap className="size-4" />
                      <span>Giảng viên</span>
                    </div>
                  </th>
                  <th className="text-center p-3 font-medium">
                    <div className="flex items-center justify-center space-x-2">
                      <Shield className="size-4" />
                      <span>Quản trị</span>
                    </div>
                  </th>
                  <th className="text-center p-3 font-medium">
                    <div className="flex items-center justify-center space-x-2">
                      <Building className="size-4" />
                      <span>Doanh nghiệp</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {permissions.map((permission, index) => (
                  <tr key={index} className="border-b hover:bg-muted/50">
                    <td className="p-3">
                      <div>
                        <div className="font-medium">{permission.feature}</div>
                        <div className="text-sm text-muted-foreground">
                          {permission.description}
                        </div>
                      </div>
                    </td>
                    <td className="text-center p-3">
                      {permission.student ? (
                        <CheckCircle2 className="size-5 text-green-600 mx-auto" />
                      ) : (
                        <XCircle className="size-5 text-red-400 mx-auto" />
                      )}
                    </td>
                    <td className="text-center p-3">
                      {permission.teacher ? (
                        <CheckCircle2 className="size-5 text-green-600 mx-auto" />
                      ) : (
                        <XCircle className="size-5 text-red-400 mx-auto" />
                      )}
                    </td>
                    <td className="text-center p-3">
                      {permission.admin ? (
                        <CheckCircle2 className="size-5 text-green-600 mx-auto" />
                      ) : (
                        <XCircle className="size-5 text-red-400 mx-auto" />
                      )}
                    </td>
                    <td className="text-center p-3">
                      {permission.company ? (
                        <CheckCircle2 className="size-5 text-green-600 mx-auto" />
                      ) : (
                        <XCircle className="size-5 text-red-400 mx-auto" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Usage Guidelines */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Hướng dẫn sử dụng</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-medium mb-2">🎓 Dành cho Sinh viên:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Đăng nhập và truy cập Dashboard cá nhân</li>
                <li>• Duyệt và đăng ký đề tài phù hợp</li>
                <li>• Tạo hoặc tham gia nhóm làm việc</li>
                <li>• Sử dụng Kanban để quản lý công việc</li>
                <li>• Viết báo cáo tuần đều đặn</li>
                <li>• Nộp bài tập và đồ án đúng hạn</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-medium mb-2">👨‍🏫 Dành cho Giảng viên:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Tạo và quản lý đề tài</li>
                <li>• Duyệt đăng ký của sinh viên</li>
                <li>• Theo dõi tiến độ qua Kanban và báo cáo</li>
                <li>• Đánh giá sinh viên theo rubric</li>
                <li>• Phản hồi báo cáo tuần</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Lưu ý quan trọng</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-medium mb-2">🛡️ Dành cho Quản trị viên:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Có quyền truy cập toàn bộ hệ thống</li>
                <li>• Chịu trách nhiệm duyệt đề tài</li>
                <li>• Quản lý tài khoản người dùng</li>
                <li>• Cấu hình tham số hệ thống</li>
                <li>• Tạo và quản lý kỳ học</li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium mb-2">🏢 Dành cho Doanh nghiệp:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Đăng đề tài thực tế từ doanh nghiệp</li>
                <li>• Tham gia đánh giá và hướng dẫn</li>
                <li>• Theo dõi tiến độ dự án</li>
                <li>• Đánh giá theo tiêu chuẩn thực tế</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
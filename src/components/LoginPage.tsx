import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { useAuth } from './AuthContext';
import { toast } from "sonner@2.0.3";
import { 
  Eye, 
  EyeOff, 
  User, 
  GraduationCap, 
  Building, 
  Shield,
  Lock,
  Mail,
  BookOpen
} from 'lucide-react';

const demoAccounts = [
  {
    role: 'student',
    email: 'student@edu.vn',
    password: 'student123',
    name: 'Sinh viên',
    icon: User,
    color: 'bg-blue-100 text-blue-800',
    description: 'Truy cập các chức năng sinh viên'
  },
  {
    role: 'teacher',
    email: 'teacher@edu.vn',
    password: 'teacher123',
    name: 'Giảng viên',
    icon: GraduationCap,
    color: 'bg-green-100 text-green-800',
    description: 'Quản lý sinh viên và đánh giá'
  },
  {
    role: 'admin',
    email: 'admin@edu.vn',
    password: 'admin123',
    name: 'Quản trị viên',
    icon: Shield,
    color: 'bg-purple-100 text-purple-800',
    description: 'Quản lý toàn hệ thống'
  },
  {
    role: 'company',
    email: 'company@tech.com',
    password: 'company123',
    name: 'Doanh nghiệp',
    icon: Building,
    color: 'bg-orange-100 text-orange-800',
    description: 'Đăng đề tài và theo dõi dự án'
  }
];

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoading } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Vui lòng nhập đầy đủ thông tin');
      return;
    }

    const success = await login(email, password);
    
    if (success) {
      toast.success('Đăng nhập thành công!');
    } else {
      toast.error('Email hoặc mật khẩu không đúng');
    }
  };

  const handleDemoLogin = (account: typeof demoAccounts[0]) => {
    setEmail(account.email);
    setPassword(account.password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl"
      >
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <BookOpen className="size-12 text-primary mr-3" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Hệ thống Quản lý Đồ án Tốt nghiệp
              </h1>
              <p className="text-gray-600">Khoa Công nghệ Thông tin</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Login Form */}
          <Card className="shadow-xl">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl text-center">Đăng nhập</CardTitle>
              <CardDescription className="text-center">
                Nhập thông tin đăng nhập để truy cập hệ thống
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="example@edu.vn"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                      disabled={isLoading}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password">Mật khẩu</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Nhập mật khẩu"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10"
                      disabled={isLoading}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={isLoading}
                    >
                      {showPassword ? (
                        <EyeOff className="size-4 text-muted-foreground" />
                      ) : (
                        <Eye className="size-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={isLoading}
                >
                  {isLoading ? 'Đang đăng nhập...' : 'Đăng nhập'}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Demo Accounts */}
          <Card className="shadow-xl">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl text-center">Tài khoản Demo</CardTitle>
              <CardDescription className="text-center">
                Chọn vai trò để trải nghiệm hệ thống
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {demoAccounts.map((account) => {
                const IconComponent = account.icon;
                return (
                  <motion.div
                    key={account.role}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Card 
                      className="cursor-pointer border-2 border-transparent hover:border-primary/50 transition-colors"
                      onClick={() => handleDemoLogin(account)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <IconComponent className="size-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <h3 className="font-semibold">{account.name}</h3>
                              <Badge className={account.color}>
                                {account.role}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {account.description}
                            </p>
                            <div className="mt-2 space-y-1 text-xs text-muted-foreground">
                              <div>📧 {account.email}</div>
                              <div>🔑 {account.password}</div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
              
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">
                  💡 Hướng dẫn sử dụng
                </h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Click vào card vai trò để tự động điền thông tin</li>
                  <li>• Hoặc nhập thủ công email và mật khẩu</li>
                  <li>• Mỗi vai trò có quyền truy cập khác nhau</li>
                  <li>• Dữ liệu được lưu trong localStorage</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 text-center text-sm text-gray-600">
          <p>© 2024 Khoa Công nghệ Thông tin. Tất cả quyền được bảo lưu.</p>
        </div>
      </motion.div>
    </div>
  );
}
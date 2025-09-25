import React from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useAuth } from './AuthContext';
import { 
  ShieldX, 
  ArrowLeft, 
  Info,
  User,
  GraduationCap,
  Shield,
  Building
} from 'lucide-react';

interface AccessDeniedProps {
  requiredRoles?: ('student' | 'teacher' | 'admin' | 'company')[];
  onGoBack?: () => void;
  feature?: string;
}

export function AccessDenied({ requiredRoles, onGoBack, feature }: AccessDeniedProps) {
  const { user } = useAuth();

  const roleLabels = {
    student: 'Sinh viên',
    teacher: 'Giảng viên',
    admin: 'Quản trị viên',
    company: 'Doanh nghiệp'
  };

  const roleIcons = {
    student: User,
    teacher: GraduationCap,
    admin: Shield,
    company: Building
  };

  const roleColors = {
    student: 'bg-blue-100 text-blue-800',
    teacher: 'bg-green-100 text-green-800',
    admin: 'bg-purple-100 text-purple-800',
    company: 'bg-orange-100 text-orange-800'
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="text-center shadow-lg">
          <CardHeader className="pb-4">
            <div className="mx-auto mb-4 p-4 rounded-full bg-red-100">
              <ShieldX className="size-8 text-red-600" />
            </div>
            <CardTitle className="text-xl text-red-700">
              Không có quyền truy cập
            </CardTitle>
            <CardDescription>
              {feature ? `Bạn không có quyền truy cập "${feature}"` : 'Bạn không có quyền truy cập trang này'}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Current Role */}
            <div className="p-4 bg-muted rounded-lg">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <span className="text-sm text-muted-foreground">Vai trò hiện tại:</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                {user?.role && (() => {
                  const IconComponent = roleIcons[user.role];
                  return (
                    <>
                      <IconComponent className="size-4" />
                      <Badge className={roleColors[user.role]}>
                        {roleLabels[user.role]}
                      </Badge>
                    </>
                  );
                })()}
              </div>
            </div>

            {/* Required Roles */}
            {requiredRoles && requiredRoles.length > 0 && (
              <div className="p-4 border rounded-lg">
                <div className="flex items-center justify-center space-x-2 mb-3">
                  <Info className="size-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-700">
                    Vai trò được phép truy cập:
                  </span>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {requiredRoles.map((role) => {
                    const IconComponent = roleIcons[role];
                    return (
                      <div key={role} className="flex items-center space-x-1">
                        <IconComponent className="size-3" />
                        <Badge variant="outline" className={roleColors[role]}>
                          {roleLabels[role]}
                        </Badge>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-3">
              {onGoBack && (
                <Button 
                  onClick={onGoBack}
                  className="w-full"
                  variant="default"
                >
                  <ArrowLeft className="size-4 mr-2" />
                  Quay lại
                </Button>
              )}
              
              <Button 
                onClick={() => window.location.reload()}
                variant="outline"
                className="w-full"
              >
                Tải lại trang
              </Button>
            </div>

            {/* Help Text */}
            <div className="text-xs text-muted-foreground">
              <p>Nếu bạn cho rằng đây là lỗi, vui lòng liên hệ quản trị viên hệ thống.</p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
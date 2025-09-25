import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Settings,
  Bell,
  Lock,
  Eye,
  Moon,
  Sun,
  Globe,
  Monitor,
  Smartphone,
  Mail,
  MessageSquare,
  Shield,
  Database,
  Users,
  Palette,
  Save,
  RotateCcw,
  AlertTriangle
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { Slider } from './ui/slider';
import { useAuth } from './AuthContext';
import { toast } from "sonner@2.0.3";

interface SettingsData {
  appearance: {
    theme: 'light' | 'dark' | 'system';
    language: string;
    fontSize: number;
    compactMode: boolean;
  };
  notifications: {
    emailNotifications: boolean;
    pushNotifications: boolean;
    weeklyReports: boolean;
    projectUpdates: boolean;
    systemAnnouncements: boolean;
    quietHours: {
      enabled: boolean;
      start: string;
      end: string;
    };
  };
  privacy: {
    profileVisibility: 'public' | 'private' | 'colleagues';
    showEmail: boolean;
    showPhone: boolean;
    activityTracking: boolean;
  };
  security: {
    twoFactorAuth: boolean;
    sessionTimeout: number;
    passwordLastChanged: string;
    loginAlerts: boolean;
  };
  system: {
    autoSave: boolean;
    backupFrequency: string;
    dataRetention: number;
    analyticsSharing: boolean;
  };
}

const defaultSettings: SettingsData = {
  appearance: {
    theme: 'light',
    language: 'vi',
    fontSize: 16,
    compactMode: false
  },
  notifications: {
    emailNotifications: true,
    pushNotifications: true,
    weeklyReports: true,
    projectUpdates: true,
    systemAnnouncements: true,
    quietHours: {
      enabled: false,
      start: '22:00',
      end: '07:00'
    }
  },
  privacy: {
    profileVisibility: 'colleagues',
    showEmail: true,
    showPhone: false,
    activityTracking: true
  },
  security: {
    twoFactorAuth: false,
    sessionTimeout: 60,
    passwordLastChanged: '2024-01-01',
    loginAlerts: true
  },
  system: {
    autoSave: true,
    backupFrequency: 'daily',
    dataRetention: 365,
    analyticsSharing: false
  }
};

export function SystemSettings() {
  const { user } = useAuth();
  const [settings, setSettings] = useState<SettingsData>(defaultSettings);
  const [hasChanges, setHasChanges] = useState(false);

  const updateSettings = (section: keyof SettingsData, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
    setHasChanges(true);
  };

  const updateNestedSettings = (section: keyof SettingsData, nestedKey: string, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [nestedKey]: {
          ...(prev[section] as any)[nestedKey],
          [key]: value
        }
      }
    }));
    setHasChanges(true);
  };

  const handleSave = () => {
    // Simulate saving settings
    setHasChanges(false);
    toast.success("Đã lưu cài đặt thành công");
  };

  const handleReset = () => {
    setSettings(defaultSettings);
    setHasChanges(false);
    toast.success("Đã khôi phục cài đặt mặc định");
  };

  const isAdmin = user?.role === 'admin';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-3">
            <Settings className="size-6" />
            Cài đặt hệ thống
          </h1>
          <p className="text-muted-foreground">
            Tùy chỉnh trải nghiệm và cài đặt bảo mật của bạn
          </p>
        </div>

        {hasChanges && (
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleReset}>
              <RotateCcw className="size-4 mr-2" />
              Khôi phục
            </Button>
            <Button onClick={handleSave}>
              <Save className="size-4 mr-2" />
              Lưu thay đổi
            </Button>
          </div>
        )}
      </div>

      <Tabs defaultValue="appearance" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="appearance">Giao diện</TabsTrigger>
          <TabsTrigger value="notifications">Thông báo</TabsTrigger>
          <TabsTrigger value="privacy">Riêng tư</TabsTrigger>
          <TabsTrigger value="security">Bảo mật</TabsTrigger>
          {isAdmin && <TabsTrigger value="system">Hệ thống</TabsTrigger>}
        </TabsList>

        <TabsContent value="appearance">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="size-5" />
                  Chủ đề giao diện
                </CardTitle>
                <CardDescription>
                  Tùy chỉnh giao diện theo sở thích của bạn
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label>Chủ đề màu</Label>
                  <div className="mt-2 grid grid-cols-3 gap-3">
                    {[
                      { value: 'light', label: 'Sáng', icon: Sun },
                      { value: 'dark', label: 'Tối', icon: Moon },
                      { value: 'system', label: 'Theo hệ thống', icon: Monitor }
                    ].map((theme) => {
                      const IconComponent = theme.icon;
                      return (
                        <Card
                          key={theme.value}
                          className={`cursor-pointer transition-colors ${
                            settings.appearance.theme === theme.value
                              ? 'border-primary bg-primary/5'
                              : 'hover:bg-muted/50'
                          }`}
                          onClick={() => updateSettings('appearance', 'theme', theme.value)}
                        >
                          <CardContent className="p-4 text-center">
                            <IconComponent className="size-6 mx-auto mb-2" />
                            <div className="text-sm font-medium">{theme.label}</div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </div>

                <Separator />

                <div>
                  <Label>Ngôn ngữ hiển thị</Label>
                  <Select
                    value={settings.appearance.language}
                    onValueChange={(value) => updateSettings('appearance', 'language', value)}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vi">Tiếng Việt</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Kích thước chữ</Label>
                  <div className="mt-2 space-y-2">
                    <Slider
                      value={[settings.appearance.fontSize]}
                      onValueChange={([value]) => updateSettings('appearance', 'fontSize', value)}
                      min={14}
                      max={20}
                      step={1}
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>14px</span>
                      <span>{settings.appearance.fontSize}px</span>
                      <span>20px</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Chế độ gọn</Label>
                    <div className="text-sm text-muted-foreground">
                      Giảm khoảng cách giữa các phần tử
                    </div>
                  </div>
                  <Switch
                    checked={settings.appearance.compactMode}
                    onCheckedChange={(checked) => updateSettings('appearance', 'compactMode', checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="notifications">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="size-5" />
                  Thông báo
                </CardTitle>
                <CardDescription>
                  Quản lý cách bạn nhận thông báo
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Mail className="size-4 text-muted-foreground" />
                    <div>
                      <Label>Email thông báo</Label>
                      <div className="text-sm text-muted-foreground">
                        Nhận thông báo qua email
                      </div>
                    </div>
                  </div>
                  <Switch
                    checked={settings.notifications.emailNotifications}
                    onCheckedChange={(checked) => updateSettings('notifications', 'emailNotifications', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Smartphone className="size-4 text-muted-foreground" />
                    <div>
                      <Label>Thông báo đẩy</Label>
                      <div className="text-sm text-muted-foreground">
                        Thông báo trên trình duyệt
                      </div>
                    </div>
                  </div>
                  <Switch
                    checked={settings.notifications.pushNotifications}
                    onCheckedChange={(checked) => updateSettings('notifications', 'pushNotifications', checked)}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Báo cáo tuần</Label>
                    <div className="text-sm text-muted-foreground">
                      Tóm tắt hoạt động hàng tuần
                    </div>
                  </div>
                  <Switch
                    checked={settings.notifications.weeklyReports}
                    onCheckedChange={(checked) => updateSettings('notifications', 'weeklyReports', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Cập nhật dự án</Label>
                    <div className="text-sm text-muted-foreground">
                      Thông báo về tiến độ dự án
                    </div>
                  </div>
                  <Switch
                    checked={settings.notifications.projectUpdates}
                    onCheckedChange={(checked) => updateSettings('notifications', 'projectUpdates', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Thông báo hệ thống</Label>
                    <div className="text-sm text-muted-foreground">
                      Cập nhật từ ban quản trị
                    </div>
                  </div>
                  <Switch
                    checked={settings.notifications.systemAnnouncements}
                    onCheckedChange={(checked) => updateSettings('notifications', 'systemAnnouncements', checked)}
                  />
                </div>

                <Separator />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <Label>Giờ im lặng</Label>
                      <div className="text-sm text-muted-foreground">
                        Tắt thông báo trong khoảng thời gian này
                      </div>
                    </div>
                    <Switch
                      checked={settings.notifications.quietHours.enabled}
                      onCheckedChange={(checked) => 
                        updateNestedSettings('notifications', 'quietHours', 'enabled', checked)
                      }
                    />
                  </div>
                  
                  {settings.notifications.quietHours.enabled && (
                    <div className="grid grid-cols-2 gap-4 ml-6">
                      <div>
                        <Label>Từ</Label>
                        <Input
                          type="time"
                          value={settings.notifications.quietHours.start}
                          onChange={(e) => 
                            updateNestedSettings('notifications', 'quietHours', 'start', e.target.value)
                          }
                        />
                      </div>
                      <div>
                        <Label>Đến</Label>
                        <Input
                          type="time"
                          value={settings.notifications.quietHours.end}
                          onChange={(e) => 
                            updateNestedSettings('notifications', 'quietHours', 'end', e.target.value)
                          }
                        />
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="privacy">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="size-5" />
                  Quyền riêng tư
                </CardTitle>
                <CardDescription>
                  Kiểm soát thông tin cá nhân của bạn
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label>Hiển thị hồ sơ</Label>
                  <Select
                    value={settings.privacy.profileVisibility}
                    onValueChange={(value) => updateSettings('privacy', 'profileVisibility', value)}
                  >
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Công khai</SelectItem>
                      <SelectItem value="colleagues">Chỉ đồng nghiệp</SelectItem>
                      <SelectItem value="private">Riêng tư</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Hiển thị email</Label>
                    <div className="text-sm text-muted-foreground">
                      Cho phép người khác xem email của bạn
                    </div>
                  </div>
                  <Switch
                    checked={settings.privacy.showEmail}
                    onCheckedChange={(checked) => updateSettings('privacy', 'showEmail', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Hiển thị số điện thoại</Label>
                    <div className="text-sm text-muted-foreground">
                      Cho phép người khác xem số điện thoại của bạn
                    </div>
                  </div>
                  <Switch
                    checked={settings.privacy.showPhone}
                    onCheckedChange={(checked) => updateSettings('privacy', 'showPhone', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Theo dõi hoạt động</Label>
                    <div className="text-sm text-muted-foreground">
                      Lưu lại lịch sử hoạt động để cải thiện trải nghiệm
                    </div>
                  </div>
                  <Switch
                    checked={settings.privacy.activityTracking}
                    onCheckedChange={(checked) => updateSettings('privacy', 'activityTracking', checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="security">
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="size-5" />
                  Bảo mật tài khoản
                </CardTitle>
                <CardDescription>
                  Quản lý cài đặt bảo mật cho tài khoản của bạn
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Xác thực 2 yếu tố</Label>
                    <div className="text-sm text-muted-foreground">
                      Thêm lớp bảo mật bổ sung cho tài khoản
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {settings.security.twoFactorAuth && (
                      <Badge variant="secondary" className="text-xs">Đã bật</Badge>
                    )}
                    <Switch
                      checked={settings.security.twoFactorAuth}
                      onCheckedChange={(checked) => updateSettings('security', 'twoFactorAuth', checked)}
                    />
                  </div>
                </div>

                <Separator />

                <div>
                  <Label>Thời gian chờ phiên</Label>
                  <div className="text-sm text-muted-foreground mb-2">
                    Tự động đăng xuất sau khoảng thời gian không hoạt động (phút)
                  </div>
                  <Select
                    value={settings.security.sessionTimeout.toString()}
                    onValueChange={(value) => updateSettings('security', 'sessionTimeout', parseInt(value))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 phút</SelectItem>
                      <SelectItem value="30">30 phút</SelectItem>
                      <SelectItem value="60">1 giờ</SelectItem>
                      <SelectItem value="120">2 giờ</SelectItem>
                      <SelectItem value="0">Không giới hạn</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Cảnh báo đăng nhập</Label>
                    <div className="text-sm text-muted-foreground">
                      Nhận thông báo khi có đăng nhập mới
                    </div>
                  </div>
                  <Switch
                    checked={settings.security.loginAlerts}
                    onCheckedChange={(checked) => updateSettings('security', 'loginAlerts', checked)}
                  />
                </div>

                <Separator />

                <div className="p-4 bg-muted rounded-lg">
                  <div className="flex items-start gap-3">
                    <Shield className="size-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-medium">Mật khẩu</div>
                      <div className="text-sm text-muted-foreground">
                        Thay đổi lần cuối: {new Date(settings.security.passwordLastChanged).toLocaleDateString('vi-VN')}
                      </div>
                      <Button size="sm" variant="outline" className="mt-2">
                        Đổi mật khẩu
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {isAdmin && (
          <TabsContent value="system">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Database className="size-5" />
                    Cài đặt hệ thống
                    <Badge variant="outline" className="ml-2">
                      Admin Only
                    </Badge>
                  </CardTitle>
                  <CardDescription>
                    Cấu hình hệ thống và sao lưu dữ liệu
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Tự động lưu</Label>
                      <div className="text-sm text-muted-foreground">
                        Tự động lưu công việc của người dùng
                      </div>
                    </div>
                    <Switch
                      checked={settings.system.autoSave}
                      onCheckedChange={(checked) => updateSettings('system', 'autoSave', checked)}
                    />
                  </div>

                  <div>
                    <Label>Tần suất sao lưu</Label>
                    <Select
                      value={settings.system.backupFrequency}
                      onValueChange={(value) => updateSettings('system', 'backupFrequency', value)}
                    >
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hourly">Mỗi giờ</SelectItem>
                        <SelectItem value="daily">Hàng ngày</SelectItem>
                        <SelectItem value="weekly">Hàng tuần</SelectItem>
                        <SelectItem value="monthly">Hàng tháng</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Thời gian lưu trữ dữ liệu</Label>
                    <div className="text-sm text-muted-foreground mb-2">
                      Số ngày lưu trữ dữ liệu đã xóa
                    </div>
                    <Input
                      type="number"
                      value={settings.system.dataRetention}
                      onChange={(e) => updateSettings('system', 'dataRetention', parseInt(e.target.value))}
                      min="1"
                      max="3650"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Chia sẻ dữ liệu phân tích</Label>
                      <div className="text-sm text-muted-foreground">
                        Chia sẻ dữ liệu ẩn danh để cải thiện hệ thống
                      </div>
                    </div>
                    <Switch
                      checked={settings.system.analyticsSharing}
                      onCheckedChange={(checked) => updateSettings('system', 'analyticsSharing', checked)}
                    />
                  </div>

                  <Separator />

                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="size-5 text-yellow-600 mt-0.5" />
                      <div>
                        <div className="font-medium text-yellow-800">
                          Cảnh báo quản trị
                        </div>
                        <div className="text-sm text-yellow-700 mt-1">
                          Thay đổi cài đặt hệ thống có thể ảnh hưởng đến tất cả người dùng. 
                          Vui lòng kiểm tra kỹ trước khi lưu.
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
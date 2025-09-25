import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  Plus, 
  Edit, 
  Trash2, 
  UserPlus, 
  UserMinus, 
  Crown, 
  Mail, 
  Phone,
  Search,
  Filter,
  MoreHorizontal,
  MessageSquare,
  Calendar,
  BookOpen,
  AlertCircle,
  CheckCircle,
  Save,
  X
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { useAuth } from './AuthContext';
import { toast } from "sonner@2.0.3";

interface GroupMember {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: 'leader' | 'member';
  skills: string[];
  joinedAt: string;
  status: 'active' | 'inactive' | 'pending';
}

interface Group {
  id: string;
  name: string;
  description: string;
  topic: string;
  supervisor: string;
  maxMembers: number;
  members: GroupMember[];
  createdAt: string;
  status: 'active' | 'completed' | 'dissolved';
  progress: number;
  lastActivity: string;
  tags: string[];
}

const mockGroups: Group[] = [
  {
    id: '1',
    name: 'AI Research Team',
    description: 'Nhóm nghiên cứu về trí tuệ nhân tạo và machine learning',
    topic: 'Hệ thống AI Chatbot cho Giáo dục',
    supervisor: 'TS. Nguyễn Văn A',
    maxMembers: 4,
    members: [
      {
        id: '1',
        name: 'Nguyễn Văn An',
        email: 'an.nguyen@email.com',
        phone: '0901234567',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        role: 'leader',
        skills: ['Python', 'TensorFlow', 'NLP'],
        joinedAt: '2024-01-15',
        status: 'active'
      },
      {
        id: '2',
        name: 'Trần Thị Bình',
        email: 'binh.tran@email.com',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
        role: 'member',
        skills: ['React', 'Node.js', 'MongoDB'],
        joinedAt: '2024-01-16',
        status: 'active'
      },
      {
        id: '3',
        name: 'Lê Minh Châu',
        email: 'chau.le@email.com',
        role: 'member',
        skills: ['UI/UX', 'Figma', 'CSS'],
        joinedAt: '2024-01-17',
        status: 'active'
      }
    ],
    createdAt: '2024-01-15',
    status: 'active',
    progress: 65,
    lastActivity: '2024-01-25',
    tags: ['AI', 'Machine Learning', 'Education']
  },
  {
    id: '2',
    name: 'Blockchain Developers',
    description: 'Nhóm phát triển ứng dụng blockchain',
    topic: 'Blockchain-based Supply Chain Management',
    supervisor: 'ThS. Trần Văn Đức',
    maxMembers: 3,
    members: [
      {
        id: '4',
        name: 'Phạm Quốc Cường',
        email: 'cuong.pham@email.com',
        role: 'leader',
        skills: ['Solidity', 'Web3.js', 'Smart Contracts'],
        joinedAt: '2024-01-10',
        status: 'active'
      },
      {
        id: '5',
        name: 'Hoàng Thị Dung',
        email: 'dung.hoang@email.com',
        role: 'member',
        skills: ['JavaScript', 'React', 'Truffle'],
        joinedAt: '2024-01-12',
        status: 'active'
      }
    ],
    createdAt: '2024-01-10',
    status: 'active',
    progress: 40,
    lastActivity: '2024-01-24',
    tags: ['Blockchain', 'Smart Contracts', 'Supply Chain']
  }
];

const statusConfig = {
  active: { label: 'Hoạt động', color: 'bg-green-100 text-green-800' },
  completed: { label: 'Hoàn thành', color: 'bg-purple-100 text-purple-800' },
  dissolved: { label: 'Đã giải tán', color: 'bg-red-100 text-red-800' }
};

const memberStatusConfig = {
  active: { label: 'Hoạt động', color: 'bg-green-100 text-green-800' },
  inactive: { label: 'Không hoạt động', color: 'bg-gray-100 text-gray-800' },
  pending: { label: 'Chờ duyệt', color: 'bg-yellow-100 text-yellow-800' }
};

interface GroupManagementProps {
  userRole: 'student' | 'teacher' | 'admin';
}

export function GroupManagement({ userRole }: GroupManagementProps) {
  const [groups, setGroups] = useState<Group[]>(mockGroups);
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newGroup, setNewGroup] = useState({
    name: '',
    description: '',
    topic: '',
    supervisor: '',
    maxMembers: 4,
    tags: ''
  });
  const { user } = useAuth();
  
  // Mock current user's group membership
  const userCurrentGroup = groups.find(group => 
    group.members.some(member => member.id === user?.id)
  );

  const filteredGroups = groups.filter(group => {
    const matchesSearch = group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         group.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         group.members.some(member => member.name.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || group.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreateGroup = () => {
    if (userRole === 'student' && userCurrentGroup) {
      toast.error('Bạn đã ở trong một nhóm, không thể tạo nhóm mới');
      return;
    }
    setIsCreateDialogOpen(true);
  };

  const handleConfirmCreateGroup = () => {
    if (!newGroup.name || !newGroup.description || !newGroup.topic) {
      toast.error('Vui lòng điền đầy đủ thông tin nhóm');
      return;
    }

    const group: Group = {
      id: Date.now().toString(),
      name: newGroup.name,
      description: newGroup.description,
      topic: newGroup.topic,
      supervisor: newGroup.supervisor || 'Chưa phân công',
      maxMembers: newGroup.maxMembers,
      members: [{
        id: user?.id || 'current-user',
        name: user?.name || 'Current User',
        email: user?.email || '',
        role: 'leader',
        skills: [],
        joinedAt: new Date().toISOString(),
        status: 'active'
      }],
      createdAt: new Date().toISOString(),
      status: 'active',
      progress: 0,
      lastActivity: new Date().toISOString(),
      tags: newGroup.tags ? newGroup.tags.split(',').map(tag => tag.trim()) : []
    };

    setGroups(prev => [...prev, group]);
    setNewGroup({ name: '', description: '', topic: '', supervisor: '', maxMembers: 4, tags: '' });
    setIsCreateDialogOpen(false);
    toast.success('Đã tạo nhóm mới thành công');
  };

  const handleJoinGroup = (groupId: string) => {
    if (userRole === 'student' && userCurrentGroup) {
      toast.error('Bạn đã ở trong một nhóm, không thể tham gia nhóm khác');
      return;
    }
    
    const group = groups.find(g => g.id === groupId);
    if (group && group.members.length >= group.maxMembers) {
      toast.error('Nhóm đã đầy, không thể tham gia');
      return;
    }

    // Add user to group
    setGroups(prev => prev.map(group => 
      group.id === groupId 
        ? {
            ...group,
            members: [
              ...group.members,
              {
                id: user?.id || 'new-member',
                name: user?.name || 'New Member',
                email: user?.email || '',
                role: 'member',
                skills: [],
                joinedAt: new Date().toISOString(),
                status: 'active'
              }
            ]
          }
        : group
    ));
    
    toast.success('Đã tham gia nhóm thành công');
  };

  const handleLeaveGroup = (groupId: string) => {
    setGroups(prev => prev.map(group => 
      group.id === groupId 
        ? { 
            ...group, 
            members: group.members.filter(member => member.id !== user?.id) 
          }
        : group
    ));
    toast.success('Đã rời khỏi nhóm');
  };

  const handleRemoveMember = (groupId: string, memberId: string) => {
    setGroups(prev => prev.map(group => 
      group.id === groupId 
        ? { ...group, members: group.members.filter(member => member.id !== memberId) }
        : group
    ));
    toast.success('Đã xóa thành viên khỏi nhóm');
  };

  const handlePromoteMember = (groupId: string, memberId: string) => {
    setGroups(prev => prev.map(group => 
      group.id === groupId 
        ? {
            ...group,
            members: group.members.map(member => ({
              ...member,
              role: member.id === memberId ? 'leader' : member.role === 'leader' ? 'member' : member.role
            }))
          }
        : group
    ));
    toast.success('Đã chuyển quyền trưởng nhóm');
  };

  const handleDissolveGroup = (groupId: string) => {
    setGroups(prev => prev.map(group => 
      group.id === groupId 
        ? { ...group, status: 'dissolved' as const }
        : group
    ));
    toast.success('Đã giải tán nhóm');
  };

  const canManageGroup = (group: Group) => {
    if (userRole === 'admin' || userRole === 'teacher') return true;
    return group.members.some(member => member.id === user?.id && member.role === 'leader');
  };

  const getActionButtons = (group: Group) => {
    const isLeader = group.members.some(member => member.id === user?.id && member.role === 'leader');
    const isMember = group.members.some(member => member.id === user?.id);

    if (userRole === 'student') {
      if (isMember) {
        return (
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => handleLeaveGroup(group.id)}
          >
            <UserMinus className="size-4 mr-2" />
            Rời nhóm
          </Button>
        );
      } else if (group.members.length < group.maxMembers) {
        return (
          <Button 
            size="sm" 
            onClick={() => handleJoinGroup(group.id)}
          >
            <UserPlus className="size-4 mr-2" />
            Tham gia
          </Button>
        );
      }
    }

    return (
      <Button 
        variant="outline" 
        size="sm"
        onClick={() => setSelectedGroup(group)}
      >
        <Users className="size-4 mr-2" />
        Xem chi tiết
      </Button>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Quản lý nhóm</h1>
          <p className="text-muted-foreground mt-1">
            Quản lý các nhóm làm việc trong dự án
          </p>
        </div>
        {(userRole === 'student' || userRole === 'admin') && (
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={handleCreateGroup}>
                <Plus className="size-4 mr-2" />
                Tạo nhóm mới
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Tạo nhóm mới</DialogTitle>
                <DialogDescription>
                  Tạo nhóm làm việc cho đề tài của bạn
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="groupName">Tên nhóm *</Label>
                  <Input
                    id="groupName"
                    value={newGroup.name}
                    onChange={(e) => setNewGroup(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Nhập tên nhóm..."
                  />
                </div>
                
                <div>
                  <Label htmlFor="groupDescription">Mô tả nhóm *</Label>
                  <Textarea
                    id="groupDescription"
                    value={newGroup.description}
                    onChange={(e) => setNewGroup(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Mô tả ngắn về nhóm..."
                    rows={3}
                  />
                </div>
                
                <div>
                  <Label htmlFor="groupTopic">Đề tài *</Label>
                  <Input
                    id="groupTopic"
                    value={newGroup.topic}
                    onChange={(e) => setNewGroup(prev => ({ ...prev, topic: e.target.value }))}
                    placeholder="Tên đề tài nhóm sẽ thực hiện..."
                  />
                </div>
                
                <div>
                  <Label htmlFor="groupSupervisor">Giảng viên hướng dẫn</Label>
                  <Input
                    id="groupSupervisor"
                    value={newGroup.supervisor}
                    onChange={(e) => setNewGroup(prev => ({ ...prev, supervisor: e.target.value }))}
                    placeholder="Tên giảng viên hướng dẫn..."
                  />
                </div>
                
                <div>
                  <Label htmlFor="maxMembers">Số thành viên tối đa</Label>
                  <Select 
                    value={newGroup.maxMembers.toString()} 
                    onValueChange={(value) => setNewGroup(prev => ({ ...prev, maxMembers: parseInt(value) }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2">2 thành viên</SelectItem>
                      <SelectItem value="3">3 thành viên</SelectItem>
                      <SelectItem value="4">4 thành viên</SelectItem>
                      <SelectItem value="5">5 thành viên</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="groupTags">Tags (phân cách bằng dấu phẩy)</Label>
                  <Input
                    id="groupTags"
                    value={newGroup.tags}
                    onChange={(e) => setNewGroup(prev => ({ ...prev, tags: e.target.value }))}
                    placeholder="VD: AI, Machine Learning, Python"
                  />
                </div>
                
                <div className="flex justify-end space-x-2">
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      setIsCreateDialogOpen(false);
                      setNewGroup({ name: '', description: '', topic: '', supervisor: '', maxMembers: 4, tags: '' });
                    }}
                  >
                    <X className="size-4 mr-2" />
                    Hủy
                  </Button>
                  <Button onClick={handleConfirmCreateGroup}>
                    <Save className="size-4 mr-2" />
                    Tạo nhóm
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="size-5 text-blue-500" />
              <div>
                <p className="text-sm text-muted-foreground">Tổng nhóm</p>
                <p className="text-2xl font-bold">{groups.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="size-5 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Hoạt động</p>
                <p className="text-2xl font-bold">
                  {groups.filter(g => g.status === 'active').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Crown className="size-5 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Hoàn thành</p>
                <p className="text-2xl font-bold">
                  {groups.filter(g => g.status === 'completed').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertCircle className="size-5 text-red-500" />
              <div>
                <p className="text-sm text-muted-foreground">Cần hỗ trợ</p>
                <p className="text-2xl font-bold">
                  {groups.filter(g => g.progress < 30).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  placeholder="Tìm kiếm nhóm, đề tài, thành viên..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Trạng thái" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tất cả</SelectItem>
                  <SelectItem value="active">Hoạt động</SelectItem>
                  <SelectItem value="completed">Hoàn thành</SelectItem>
                  <SelectItem value="dissolved">Đã giải tán</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <Filter className="size-4 mr-2" />
                Bộ lọc
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Groups Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGroups.map((group, index) => (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="h-full hover:shadow-md transition-all duration-200">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg line-clamp-1 mb-2">
                      {group.name}
                    </CardTitle>
                    <div className="flex items-center gap-2 mb-3">
                      <Badge className={statusConfig[group.status].color}>
                        {statusConfig[group.status].label}
                      </Badge>
                      <Badge variant="outline">
                        {group.members.length}/{group.maxMembers}
                      </Badge>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="size-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setSelectedGroup(group)}>
                        <Users className="size-4 mr-2" />
                        Xem chi tiết
                      </DropdownMenuItem>
                      {canManageGroup(group) && (
                        <>
                          <DropdownMenuItem>
                            <Edit className="size-4 mr-2" />
                            Chỉnh sửa
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <MessageSquare className="size-4 mr-2" />
                            Gửi tin nhắn
                          </DropdownMenuItem>
                          {userRole === 'admin' && (
                            <DropdownMenuItem 
                              onClick={() => handleDissolveGroup(group.id)}
                              className="text-destructive"
                            >
                              <Trash2 className="size-4 mr-2" />
                              Giải tán nhóm
                            </DropdownMenuItem>
                          )}
                        </>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <CardDescription className="line-clamp-2">
                  {group.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-4">
                  {/* Topic */}
                  <div className="flex items-center text-sm text-muted-foreground">
                    <BookOpen className="size-4 mr-2" />
                    <span className="truncate">{group.topic}</span>
                  </div>

                  {/* Progress */}
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span>Tiến độ</span>
                      <span>{group.progress}%</span>
                    </div>
                    <Progress value={group.progress} className="h-2" />
                  </div>

                  {/* Members */}
                  <div>
                    <p className="text-sm font-medium mb-2">Thành viên</p>
                    <div className="flex items-center justify-between">
                      <div className="flex -space-x-2">
                        {group.members.slice(0, 4).map((member) => (
                          <Avatar key={member.id} className="size-8 border-2 border-background">
                            <AvatarImage src={member.avatar} alt={member.name} />
                            <AvatarFallback className="text-xs">
                              {member.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                        {group.members.length > 4 && (
                          <div className="size-8 rounded-full bg-muted border-2 border-background flex items-center justify-center text-xs font-medium">
                            +{group.members.length - 4}
                          </div>
                        )}
                      </div>
                      {group.members.some(m => m.role === 'leader') && (
                        <Crown className="size-4 text-yellow-500" />
                      )}
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1">
                    {group.tags.slice(0, 3).map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {group.tags.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{group.tags.length - 3}
                      </Badge>
                    )}
                  </div>

                  {/* Last activity */}
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Calendar className="size-3 mr-1" />
                    <span>Hoạt động: {new Date(group.lastActivity).toLocaleDateString('vi-VN')}</span>
                  </div>

                  {/* Actions */}
                  <div className="pt-2">
                    {getActionButtons(group)}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {filteredGroups.length === 0 && (
        <div className="text-center py-12">
          <Users className="size-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">Không có nhóm nào</h3>
          <p className="text-muted-foreground">
            {searchQuery ? 'Không tìm thấy nhóm phù hợp.' : 'Chưa có nhóm nào được tạo.'}
          </p>
        </div>
      )}

      {/* Group Detail Modal */}
      <Dialog open={!!selectedGroup} onOpenChange={() => setSelectedGroup(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-xl">{selectedGroup?.name}</DialogTitle>
            <DialogDescription>
              Chi tiết nhóm và quản lý thành viên
            </DialogDescription>
          </DialogHeader>
          
          {selectedGroup && (
            <Tabs defaultValue="overview" className="mt-4">
              <TabsList>
                <TabsTrigger value="overview">Tổng quan</TabsTrigger>
                <TabsTrigger value="members">Thành viên ({selectedGroup.members.length})</TabsTrigger>
                <TabsTrigger value="activity">Hoạt động</TabsTrigger>
                {canManageGroup(selectedGroup) && (
                  <TabsTrigger value="settings">Cài đặt</TabsTrigger>
                )}
              </TabsList>
              
              <TabsContent value="overview" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2">Thông tin cơ bản</h4>
                      <div className="space-y-2 text-sm">
                        <p><strong>Đề tài:</strong> {selectedGroup.topic}</p>
                        <p><strong>Giảng viên hướng dẫn:</strong> {selectedGroup.supervisor}</p>
                        <p><strong>Trạng thái:</strong> 
                          <Badge className={`ml-2 ${statusConfig[selectedGroup.status].color}`}>
                            {statusConfig[selectedGroup.status].label}
                          </Badge>
                        </p>
                        <p><strong>Ngày tạo:</strong> {new Date(selectedGroup.createdAt).toLocaleDateString('vi-VN')}</p>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-2">Tiến độ dự án</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm">Hoàn thành</span>
                          <span className="text-sm font-medium">{selectedGroup.progress}%</span>
                        </div>
                        <Progress value={selectedGroup.progress} className="h-3" />
                        <p className="text-xs text-muted-foreground">
                          Cập nhật lần cuối: {new Date(selectedGroup.lastActivity).toLocaleDateString('vi-VN')}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                <Card>
                  <CardContent className="p-4">
                    <h4 className="font-medium mb-2">Mô tả</h4>
                    <p className="text-sm text-muted-foreground">{selectedGroup.description}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <h4 className="font-medium mb-2">Tags</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedGroup.tags.map((tag, index) => (
                        <Badge key={index} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="members" className="space-y-4">
                <div className="space-y-3">
                  {selectedGroup.members.map((member) => (
                    <Card key={member.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Avatar className="size-10">
                              <AvatarImage src={member.avatar} alt={member.name} />
                              <AvatarFallback>
                                {member.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="flex items-center space-x-2">
                                <h4 className="font-medium">{member.name}</h4>
                                {member.role === 'leader' && (
                                  <Crown className="size-4 text-yellow-500" />
                                )}
                                <Badge className={memberStatusConfig[member.status].color}>
                                  {memberStatusConfig[member.status].label}
                                </Badge>
                              </div>
                              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                <div className="flex items-center">
                                  <Mail className="size-3 mr-1" />
                                  <span>{member.email}</span>
                                </div>
                                {member.phone && (
                                  <div className="flex items-center">
                                    <Phone className="size-3 mr-1" />
                                    <span>{member.phone}</span>
                                  </div>
                                )}
                              </div>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {member.skills.map((skill, index) => (
                                  <Badge key={index} variant="secondary" className="text-xs">
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                          
                          {canManageGroup(selectedGroup) && (
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="size-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <MessageSquare className="size-4 mr-2" />
                                  Gửi tin nhắn
                                </DropdownMenuItem>
                                {member.role !== 'leader' && (
                                  <DropdownMenuItem onClick={() => handlePromoteMember(selectedGroup.id, member.id)}>
                                    <Crown className="size-4 mr-2" />
                                    Chọn làm trưởng nhóm
                                  </DropdownMenuItem>
                                )}
                                <DropdownMenuItem 
                                  onClick={() => handleRemoveMember(selectedGroup.id, member.id)}
                                  className="text-destructive"
                                >
                                  <UserMinus className="size-4 mr-2" />
                                  Xóa khỏi nhóm
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="activity" className="space-y-4">
                <div className="text-center py-8">
                  <Calendar className="size-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">Lịch sử hoạt động</h3>
                  <p className="text-muted-foreground">
                    Tính năng này sẽ được triển khai trong phiên bản tương lai
                  </p>
                </div>
              </TabsContent>
              
              {canManageGroup(selectedGroup) && (
                <TabsContent value="settings" className="space-y-4">
                  <Card>
                    <CardContent className="p-4">
                      <h4 className="font-medium mb-4">Cài đặt nhóm</h4>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Tự động duyệt thành viên mới</p>
                            <p className="text-sm text-muted-foreground">
                              Thành viên mới sẽ tự động được chấp nhận
                            </p>
                          </div>
                          {/* <Switch /> */}
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-medium">Cho phép rời nhóm tự do</p>
                            <p className="text-sm text-muted-foreground">
                              Thành viên có thể rời nhóm mà không cần duyệt
                            </p>
                          </div>
                          {/* <Switch /> */}
                        </div>

                        {userRole === 'admin' && (
                          <div className="pt-4 border-t">
                            <Button 
                              variant="destructive"
                              onClick={() => handleDissolveGroup(selectedGroup.id)}
                            >
                              <Trash2 className="size-4 mr-2" />
                              Giải tán nhóm
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              )}
            </Tabs>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
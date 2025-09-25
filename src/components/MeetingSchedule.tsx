import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  Users, 
  MapPin, 
  Plus, 
  Edit, 
  Trash2, 
  CheckCircle,
  X,
  AlertTriangle,
  Video,
  MessageSquare
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useAuth } from './AuthContext';
import { toast } from "sonner@2.0.3";

interface Meeting {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  duration: number; // in minutes
  location: string;
  type: 'online' | 'offline';
  organizer: string;
  attendees: string[];
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
  isJoined?: boolean;
  createdAt: string;
  canEdit: boolean;
  canDelete: boolean;
}

const mockMeetings: Meeting[] = [
  {
    id: '1',
    title: 'Họp tuần - Review tiến độ',
    description: 'Báo cáo tiến độ tuần 5 và thảo luận về kế hoạch tuần 6',
    date: '2024-01-25',
    time: '14:00',
    duration: 60,
    location: 'Phòng họp A101',
    type: 'offline',
    organizer: 'TS. Nguyễn Văn Minh',
    attendees: ['Nhóm Alpha Team'],
    status: 'scheduled',
    createdAt: '2024-01-20',
    canEdit: true,
    canDelete: true
  },
  {
    id: '2', 
    title: 'Thảo luận thiết kế UI/UX',
    description: 'Review wireframe và prototype giao diện người dùng',
    date: '2024-01-22',
    time: '10:30',
    duration: 90,
    location: 'Google Meet',
    type: 'online',
    organizer: 'TS. Nguyễn Văn Minh',
    attendees: ['Nhóm Alpha Team'],
    status: 'completed',
    isJoined: true,
    createdAt: '2024-01-18',
    canEdit: false,
    canDelete: false
  },
  {
    id: '3',
    title: 'Báo cáo cuối kỳ',
    description: 'Thuyết trình kết quả đồ án và demo sản phẩm',
    date: '2024-02-15',
    time: '09:00',
    duration: 45,
    location: 'Hội trường B',
    type: 'offline',
    organizer: 'TS. Nguyễn Văn Minh',
    attendees: ['Nhóm Alpha Team', 'Hội đồng đánh giá'],
    status: 'scheduled',
    createdAt: '2024-01-15',
    canEdit: true,
    canDelete: true
  }
];

interface MeetingScheduleProps {
  userRole: 'student' | 'teacher' | 'admin' | 'company';
  isGroupLeader?: boolean;
}

export function MeetingSchedule({ userRole, isGroupLeader = false }: MeetingScheduleProps) {
  const [meetings, setMeetings] = useState<Meeting[]>(mockMeetings);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);
  const { user } = useAuth();

  const [newMeeting, setNewMeeting] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    duration: 60,
    location: '',
    type: 'offline' as 'online' | 'offline'
  });

  // Check if user can create meetings (only group leader and teacher)
  const canCreateMeeting = userRole === 'teacher' || isGroupLeader;

  // Check if meeting time has passed
  const isMeetingPast = (date: string, time: string) => {
    const meetingDateTime = new Date(`${date}T${time}`);
    return meetingDateTime < new Date();
  };

  // Check if meeting is currently happening
  const isMeetingOngoing = (date: string, time: string, duration: number) => {
    const now = new Date();
    const meetingStart = new Date(`${date}T${time}`);
    const meetingEnd = new Date(meetingStart.getTime() + duration * 60000);
    return now >= meetingStart && now <= meetingEnd;
  };

  const handleCreateMeeting = () => {
    if (!newMeeting.title || !newMeeting.date || !newMeeting.time) {
      toast.error("Vui lòng điền đầy đủ thông tin cuộc họp");
      return;
    }

    const meetingDateTime = new Date(`${newMeeting.date}T${newMeeting.time}`);
    if (meetingDateTime <= new Date()) {
      toast.error("Thời gian họp phải sau thời điểm hiện tại");
      return;
    }

    const meeting: Meeting = {
      id: Date.now().toString(),
      ...newMeeting,
      organizer: user?.name || 'Unknown',
      attendees: ['Nhóm Alpha Team'],
      status: 'scheduled',
      createdAt: new Date().toISOString(),
      canEdit: true,
      canDelete: true
    };

    setMeetings(prev => [meeting, ...prev]);
    setNewMeeting({
      title: '',
      description: '',
      date: '',
      time: '',
      duration: 60,
      location: '',
      type: 'offline'
    });
    setIsCreateOpen(false);
    toast.success("Đã tạo lịch họp thành công");
  };

  const handleJoinMeeting = (meetingId: string) => {
    const meeting = meetings.find(m => m.id === meetingId);
    if (!meeting) return;

    const isOngoing = isMeetingOngoing(meeting.date, meeting.time, meeting.duration);
    if (!isOngoing) {
      toast.error("Cuộc họp chưa bắt đầu hoặc đã kết thúc");
      return;
    }

    setMeetings(prev => prev.map(m => 
      m.id === meetingId ? { ...m, isJoined: true } : m
    ));
    toast.success("Đã đánh dấu tham gia cuộc họp");
  };

  const handleDeleteMeeting = (meetingId: string) => {
    const meeting = meetings.find(m => m.id === meetingId);
    if (!meeting) return;

    if (isMeetingPast(meeting.date, meeting.time)) {
      toast.error("Không thể xóa cuộc họp đã qua");
      return;
    }

    setMeetings(prev => prev.filter(m => m.id !== meetingId));
    toast.success("Đã xóa lịch họp");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'ongoing': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'scheduled': return 'Đã lên lịch';
      case 'ongoing': return 'Đang diễn ra';
      case 'completed': return 'Đã hoàn thành';
      case 'cancelled': return 'Đã hủy';
      default: return 'Không xác định';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Lịch họp</h2>
          <p className="text-muted-foreground">
            {canCreateMeeting ? 'Quản lý và tạo lịch họp nhóm' : 'Xem lịch họp và tham gia'}
          </p>
        </div>
        {canCreateMeeting && (
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="size-4 mr-2" />
                Tạo lịch họp
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Tạo lịch họp mới</DialogTitle>
                <DialogDescription>
                  Lên lịch cuộc họp với nhóm và giảng viên hướng dẫn
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Tiêu đề cuộc họp</Label>
                  <Input
                    id="title"
                    value={newMeeting.title}
                    onChange={(e) => setNewMeeting(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Họp tuần - Review tiến độ"
                  />
                </div>
                <div>
                  <Label htmlFor="description">Mô tả</Label>
                  <Textarea
                    id="description"
                    value={newMeeting.description}
                    onChange={(e) => setNewMeeting(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Nội dung và mục đích cuộc họp..."
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date">Ngày</Label>
                    <Input
                      id="date"
                      type="date"
                      value={newMeeting.date}
                      onChange={(e) => setNewMeeting(prev => ({ ...prev, date: e.target.value }))}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  <div>
                    <Label htmlFor="time">Giờ</Label>
                    <Input
                      id="time"
                      type="time"
                      value={newMeeting.time}
                      onChange={(e) => setNewMeeting(prev => ({ ...prev, time: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="duration">Thời lượng (phút)</Label>
                    <Select value={newMeeting.duration.toString()} onValueChange={(value) => 
                      setNewMeeting(prev => ({ ...prev, duration: parseInt(value) }))
                    }>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="30">30 phút</SelectItem>
                        <SelectItem value="45">45 phút</SelectItem>
                        <SelectItem value="60">1 giờ</SelectItem>
                        <SelectItem value="90">1.5 giờ</SelectItem>
                        <SelectItem value="120">2 giờ</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="type">Hình thức</Label>
                    <Select value={newMeeting.type} onValueChange={(value: 'online' | 'offline') => 
                      setNewMeeting(prev => ({ ...prev, type: value }))
                    }>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="offline">Trực tiếp</SelectItem>
                        <SelectItem value="online">Trực tuyến</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="location">Địa điểm/Link</Label>
                  <Input
                    id="location"
                    value={newMeeting.location}
                    onChange={(e) => setNewMeeting(prev => ({ ...prev, location: e.target.value }))}
                    placeholder={newMeeting.type === 'online' ? 'Link Google Meet/Zoom' : 'Phòng họp A101'}
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsCreateOpen(false)}>
                    Hủy
                  </Button>
                  <Button onClick={handleCreateMeeting}>
                    Tạo lịch họp
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Meetings List */}
      <div className="space-y-4">
        <AnimatePresence>
          {meetings.map((meeting) => {
            const isPast = isMeetingPast(meeting.date, meeting.time);
            const isOngoing = isMeetingOngoing(meeting.date, meeting.time, meeting.duration);
            const canJoin = isOngoing && !meeting.isJoined && userRole === 'student';

            return (
              <motion.div
                key={meeting.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="group"
              >
                <Card className={`hover:shadow-md transition-all duration-200 ${
                  isOngoing ? 'ring-2 ring-green-500 bg-green-50/50' : ''
                }`}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <CardTitle className="text-lg">{meeting.title}</CardTitle>
                          <Badge className={getStatusColor(meeting.status)}>
                            {getStatusText(meeting.status)}
                          </Badge>
                          {isOngoing && (
                            <Badge className="bg-green-500 text-white animate-pulse">
                              <Clock className="size-3 mr-1" />
                              Đang diễn ra
                            </Badge>
                          )}
                        </div>
                        <CardDescription className="mb-3">
                          {meeting.description}
                        </CardDescription>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <Calendar className="size-4 text-muted-foreground" />
                            <span>{new Date(meeting.date).toLocaleDateString('vi-VN')}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="size-4 text-muted-foreground" />
                            <span>{meeting.time} ({meeting.duration} phút)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            {meeting.type === 'online' ? (
                              <Video className="size-4 text-muted-foreground" />
                            ) : (
                              <MapPin className="size-4 text-muted-foreground" />
                            )}
                            <span>{meeting.location}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users className="size-4 text-muted-foreground" />
                            <span>{meeting.attendees.join(', ')}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center gap-2">
                            <Avatar className="size-6">
                              <AvatarFallback className="text-xs">
                                {meeting.organizer.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm text-muted-foreground">
                              Tổ chức bởi {meeting.organizer}
                            </span>
                          </div>
                          
                          {meeting.isJoined && (
                            <Badge variant="outline" className="text-green-600 border-green-600">
                              <CheckCircle className="size-3 mr-1" />
                              Đã tham gia
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        {canJoin && (
                          <Button 
                            size="sm"
                            onClick={() => handleJoinMeeting(meeting.id)}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <CheckCircle className="size-4 mr-2" />
                            Tham gia
                          </Button>
                        )}
                        
                        {canCreateMeeting && meeting.canEdit && !isPast && (
                          <Button variant="outline" size="sm">
                            <Edit className="size-4 mr-2" />
                            Sửa
                          </Button>
                        )}
                        
                        {canCreateMeeting && meeting.canDelete && !isPast && (
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDeleteMeeting(meeting.id)}
                            className="text-red-600 hover:text-red-700 hover:border-red-200"
                          >
                            <Trash2 className="size-4 mr-2" />
                            Xóa
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {meetings.length === 0 && (
        <div className="text-center py-12">
          <Calendar className="size-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium mb-2">Chưa có lịch họp nào</h3>
          <p className="text-muted-foreground mb-6">
            {canCreateMeeting 
              ? 'Tạo lịch họp đầu tiên để bắt đầu làm việc với nhóm'
              : 'Giảng viên hoặc nhóm trưởng sẽ tạo lịch họp cho nhóm'
            }
          </p>
          {canCreateMeeting && (
            <Button onClick={() => setIsCreateOpen(true)}>
              <Plus className="size-4 mr-2" />
              Tạo lịch họp đầu tiên
            </Button>
          )}
        </div>
      )}

      {meetings.some(meeting => isMeetingPast(meeting.date, meeting.time)) && (
        <div className="flex items-center gap-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <AlertTriangle className="size-4 text-yellow-600" />
          <span className="text-sm text-yellow-800">
            Một số cuộc họp đã qua không thể chỉnh sửa hoặc xóa
          </span>
        </div>
      )}
    </div>
  );
}
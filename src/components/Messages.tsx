import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  MessageSquare, 
  Send, 
  Search, 
  Plus, 
  Phone, 
  Video, 
  MoreHorizontal,
  Paperclip,
  Smile,
  Archive,
  Star,
  Flag,
  Users,
  User,
  Clock,
  Check,
  CheckCheck
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { useAuth } from './AuthContext';
import { toast } from "sonner@2.0.3";

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  content: string;
  timestamp: string;
  type: 'text' | 'file' | 'image';
  status: 'sent' | 'delivered' | 'read';
  attachments?: string[];
}

interface Conversation {
  id: string;
  type: 'direct' | 'group';
  name: string;
  avatar?: string;
  participants: {
    id: string;
    name: string;
    avatar?: string;
    role: 'student' | 'teacher' | 'admin' | 'company';
    isOnline: boolean;
  }[];
  lastMessage: Message;
  unreadCount: number;
  isPinned: boolean;
  isArchived: boolean;
  messages: Message[];
}

const mockConversations: Conversation[] = [
  {
    id: '1',
    type: 'group',
    name: 'AI Research Team',
    avatar: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=150&h=150&fit=crop&crop=face',
    participants: [
      {
        id: '1',
        name: 'Nguyễn Văn An',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        role: 'student',
        isOnline: true
      },
      {
        id: '2',
        name: 'Trần Thị Bình',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
        role: 'student',
        isOnline: false
      },
      {
        id: '3',
        name: 'TS. Nguyễn Văn A',
        role: 'teacher',
        isOnline: true
      }
    ],
    lastMessage: {
      id: '1',
      senderId: '1',
      senderName: 'Nguyễn Văn An',
      content: 'Model training đã hoàn thành, accuracy đạt 85%!',
      timestamp: '2024-01-28 14:30',
      type: 'text',
      status: 'read'
    },
    unreadCount: 2,
    isPinned: true,
    isArchived: false,
    messages: [
      {
        id: '1',
        senderId: '1',
        senderName: 'Nguyễn Văn An',
        content: 'Chào các bạn, mình đã hoàn thành phần training model.',
        timestamp: '2024-01-28 14:25',
        type: 'text',
        status: 'read'
      },
      {
        id: '2',
        senderId: '3',
        senderName: 'TS. Nguyễn Văn A',
        content: 'Tốt lắm! Accuracy bao nhiêu rồi An?',
        timestamp: '2024-01-28 14:27',
        type: 'text',
        status: 'read'
      },
      {
        id: '3',
        senderId: '1',
        senderName: 'Nguyễn Văn An',
        content: 'Model training đã hoàn thành, accuracy đạt 85%!',
        timestamp: '2024-01-28 14:30',
        type: 'text',
        status: 'read'
      }
    ]
  },
  {
    id: '2',
    type: 'direct',
    name: 'ThS. Trần Văn Đức',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    participants: [
      {
        id: '4',
        name: 'ThS. Trần Văn Đức',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        role: 'teacher',
        isOnline: false
      }
    ],
    lastMessage: {
      id: '4',
      senderId: '4',
      senderName: 'ThS. Trần Văn Đức',
      content: 'Báo cáo tuần tới hạn vào thứ 6, nhớ nộp đúng hạn nhé.',
      timestamp: '2024-01-27 16:45',
      type: 'text',
      status: 'delivered'
    },
    unreadCount: 0,
    isPinned: false,
    isArchived: false,
    messages: [
      {
        id: '4',
        senderId: '4',
        senderName: 'ThS. Trần Văn Đức',
        content: 'Báo cáo tuần tới hạn vào thứ 6, nhớ nộp đúng hạn nhé.',
        timestamp: '2024-01-27 16:45',
        type: 'text',
        status: 'delivered'
      }
    ]
  },
  {
    id: '3',
    type: 'group',
    name: 'Blockchain Developers',
    participants: [
      {
        id: '5',
        name: 'Phạm Quốc Cường',
        role: 'student',
        isOnline: true
      },
      {
        id: '6',
        name: 'Hoàng Thị Dung',
        role: 'student',
        isOnline: true
      }
    ],
    lastMessage: {
      id: '5',
      senderId: '5',
      senderName: 'Phạm Quốc Cường',
      content: 'Smart contract đã deploy lên testnet thành công.',
      timestamp: '2024-01-26 10:15',
      type: 'text',
      status: 'read'
    },
    unreadCount: 0,
    isPinned: false,
    isArchived: false,
    messages: [
      {
        id: '5',
        senderId: '5',
        senderName: 'Phạm Quốc Cường',
        content: 'Smart contract đã deploy lên testnet thành công.',
        timestamp: '2024-01-26 10:15',
        type: 'text',
        status: 'read'
      }
    ]
  }
];

interface MessagesProps {
  userRole: 'student' | 'teacher' | 'admin' | 'company';
}

export function Messages({ userRole }: MessagesProps) {
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(conversations[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [showNewChatDialog, setShowNewChatDialog] = useState(false);
  const { user } = useAuth();

  const filteredConversations = conversations.filter(conversation =>
    conversation.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conversation.participants.some(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;

    const message: Message = {
      id: Date.now().toString(),
      senderId: user?.id || 'current-user',
      senderName: user?.name || 'Bạn',
      content: newMessage,
      timestamp: new Date().toLocaleString('vi-VN'),
      type: 'text',
      status: 'sent'
    };

    setConversations(prev => prev.map(conv =>
      conv.id === selectedConversation.id
        ? {
            ...conv,
            messages: [...conv.messages, message],
            lastMessage: message
          }
        : conv
    ));

    setSelectedConversation(prev => prev ? {
      ...prev,
      messages: [...prev.messages, message],
      lastMessage: message
    } : null);

    setNewMessage('');
    toast.success('Đã gửi tin nhắn');
  };

  const handlePinConversation = (conversationId: string) => {
    setConversations(prev => prev.map(conv =>
      conv.id === conversationId
        ? { ...conv, isPinned: !conv.isPinned }
        : conv
    ));
    toast.success('Đã cập nhật trạng thái ghim');
  };

  const handleArchiveConversation = (conversationId: string) => {
    setConversations(prev => prev.map(conv =>
      conv.id === conversationId
        ? { ...conv, isArchived: !conv.isArchived }
        : conv
    ));
    toast.success('Đã cập nhật trạng thái lưu trữ');
  };

  const getMessageStatusIcon = (status: string) => {
    switch (status) {
      case 'sent':
        return <Check className="size-3 text-gray-400" />;
      case 'delivered':
        return <CheckCheck className="size-3 text-gray-400" />;
      case 'read':
        return <CheckCheck className="size-3 text-blue-500" />;
      default:
        return null;
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();
    
    if (isToday) {
      return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    } else {
      return date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
    }
  };

  return (
    <div className="h-[80vh] flex bg-card rounded-lg border">
      {/* Conversations Sidebar */}
      <div className="w-80 border-r flex flex-col">
        {/* Header */}
        <div className="p-4 border-b">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold">Tin nhắn</h2>
            <Dialog open={showNewChatDialog} onOpenChange={setShowNewChatDialog}>
              <DialogTrigger asChild>
                <Button size="sm">
                  <Plus className="size-4" />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Cuộc trò chuyện mới</DialogTitle>
                  <DialogDescription>
                    Tạo cuộc trò chuyện mới với thành viên khác
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Input placeholder="Tìm kiếm người dùng..." />
                  </div>
                  <div className="text-center py-8 text-muted-foreground">
                    Tính năng tạo cuộc trò chuyện mới sẽ được triển khai sớm
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Tìm kiếm cuộc trò chuyện..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Conversations List */}
        <ScrollArea className="flex-1">
          <div className="p-2 space-y-1">
            {filteredConversations.map((conversation) => (
              <motion.div
                key={conversation.id}
                whileHover={{ x: 4 }}
                className={`p-3 rounded-lg cursor-pointer transition-colors ${
                  selectedConversation?.id === conversation.id
                    ? 'bg-primary/10 border border-primary/20'
                    : 'hover:bg-muted/50'
                }`}
                onClick={() => setSelectedConversation(conversation)}
              >
                <div className="flex items-start space-x-3">
                  <div className="relative">
                    <Avatar className="size-10">
                      <AvatarImage src={conversation.avatar} alt={conversation.name} />
                      <AvatarFallback>
                        {conversation.type === 'group' ? (
                          <Users className="size-5" />
                        ) : (
                          conversation.name.split(' ').map(n => n[0]).join('')
                        )}
                      </AvatarFallback>
                    </Avatar>
                    {conversation.type === 'direct' && conversation.participants[0]?.isOnline && (
                      <div className="absolute -bottom-0.5 -right-0.5 size-3 bg-green-500 rounded-full border-2 border-background" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <h3 className="font-medium text-sm truncate">{conversation.name}</h3>
                        {conversation.isPinned && <Star className="size-3 text-yellow-500" />}
                      </div>
                      <div className="flex items-center space-x-1">
                        <span className="text-xs text-muted-foreground">
                          {formatTimestamp(conversation.lastMessage.timestamp)}
                        </span>
                        {conversation.unreadCount > 0 && (
                          <Badge className="size-5 text-xs p-0 flex items-center justify-center min-w-[20px]">
                            {conversation.unreadCount}
                          </Badge>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {conversation.lastMessage.content}
                    </p>
                    {conversation.type === 'group' && (
                      <p className="text-xs text-muted-foreground truncate">
                        {conversation.participants.length} thành viên
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Chat Area */}
      {selectedConversation ? (
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Avatar className="size-10">
                <AvatarImage src={selectedConversation.avatar} alt={selectedConversation.name} />
                <AvatarFallback>
                  {selectedConversation.type === 'group' ? (
                    <Users className="size-5" />
                  ) : (
                    selectedConversation.name.split(' ').map(n => n[0]).join('')
                  )}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-medium">{selectedConversation.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {selectedConversation.type === 'group' 
                    ? `${selectedConversation.participants.length} thành viên`
                    : selectedConversation.participants[0]?.isOnline ? 'Đang online' : 'Không hoạt động'
                  }
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm">
                <Phone className="size-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Video className="size-4" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => handlePinConversation(selectedConversation.id)}>
                    <Star className="size-4 mr-2" />
                    {selectedConversation.isPinned ? 'Bỏ ghim' : 'Ghim cuộc trò chuyện'}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleArchiveConversation(selectedConversation.id)}>
                    <Archive className="size-4 mr-2" />
                    {selectedConversation.isArchived ? 'Bỏ lưu trữ' : 'Lưu trữ'}
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Flag className="size-4 mr-2" />
                    Báo cáo
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Messages Area */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {selectedConversation.messages.map((message, index) => {
                const isCurrentUser = message.senderId === user?.id || message.senderId === 'current-user';
                const showAvatar = !isCurrentUser && (
                  index === 0 || 
                  selectedConversation.messages[index - 1].senderId !== message.senderId
                );

                return (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`flex items-end space-x-2 max-w-[70%] ${isCurrentUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
                      {showAvatar && !isCurrentUser && (
                        <Avatar className="size-6">
                          <AvatarImage src={message.senderAvatar} alt={message.senderName} />
                          <AvatarFallback className="text-xs">
                            {message.senderName.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                      )}
                      {!showAvatar && !isCurrentUser && <div className="size-6" />}
                      
                      <div className={`rounded-lg px-3 py-2 ${
                        isCurrentUser 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-muted'
                      }`}>
                        {!isCurrentUser && showAvatar && (
                          <p className="text-xs font-medium mb-1">{message.senderName}</p>
                        )}
                        <p className="text-sm">{message.content}</p>
                        <div className={`flex items-center justify-between mt-1 space-x-2 ${
                          isCurrentUser ? 'flex-row-reverse' : ''
                        }`}>
                          <span className={`text-xs ${
                            isCurrentUser ? 'text-primary-foreground/70' : 'text-muted-foreground'
                          }`}>
                            {formatTimestamp(message.timestamp)}
                          </span>
                          {isCurrentUser && getMessageStatusIcon(message.status)}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </ScrollArea>

          {/* Message Input */}
          <div className="p-4 border-t">
            <div className="flex items-end space-x-2">
              <Button variant="ghost" size="sm">
                <Paperclip className="size-4" />
              </Button>
              <div className="flex-1 relative">
                <Textarea
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Nhập tin nhắn..."
                  className="min-h-[40px] max-h-32 resize-none pr-10"
                  rows={1}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                />
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="absolute right-2 bottom-2"
                >
                  <Smile className="size-4" />
                </Button>
              </div>
              <Button 
                onClick={handleSendMessage}
                disabled={!newMessage.trim()}
                size="sm"
              >
                <Send className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <MessageSquare className="size-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">Chọn cuộc trò chuyện</h3>
            <p className="text-muted-foreground">
              Chọn một cuộc trò chuyện từ danh sách bên trái để bắt đầu
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  MoreVertical, 
  Calendar, 
  User, 
  MessageCircle, 
  Paperclip,
  Edit,
  Trash2,
  Clock,
  Flag,
  ArrowLeft,
  Users,
  GraduationCap,
  BookOpen
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useAuth } from './AuthContext';
import { toast } from "sonner@2.0.3";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface Task {
  id: string;
  title: string;
  description: string;
  assignee?: {
    name: string;
    avatar?: string;
    id?: string;
  };
  dueDate?: string;
  priority: 'low' | 'medium' | 'high';
  comments: number;
  attachments: number;
  labels?: string[];
  createdBy?: string;
  status: 'todo' | 'doing' | 'review' | 'done';
}

interface Column {
  id: string;
  title: string;
  color: string;
  tasks: Task[];
}

interface Group {
  id: string;
  name: string;
  topic: string;
  members: {
    id: string;
    name: string;
    role: 'leader' | 'member';
    avatar?: string;
  }[];
  teacherId: string;
  semester: string;
  year: string;
}

// Mock data for groups supervised by teacher
const mockGroups: Group[] = [
  {
    id: 'group1',
    name: 'Nhóm Alpha',
    topic: 'Hệ thống quản lý thư viện trường đại học',
    members: [
      { id: 'leader1', name: 'Nguyễn Văn A', role: 'leader' },
      { id: 'member1', name: 'Trần Thị B', role: 'member' },
      { id: 'member2', name: 'Lê Văn C', role: 'member' },
      { id: 'member3', name: 'Phạm Thị D', role: 'member' }
    ],
    teacherId: 'teacher1',
    semester: 'HK1',
    year: '2024-2025'
  },
  {
    id: 'group2',
    name: 'Nhóm Beta',
    topic: 'Ứng dụng mobile quản lý học tập',
    members: [
      { id: 'leader2', name: 'Hoàng Văn E', role: 'leader' },
      { id: 'member4', name: 'Đỗ Thị F', role: 'member' },
      { id: 'member5', name: 'Vũ Văn G', role: 'member' }
    ],
    teacherId: 'teacher1',
    semester: 'HK1',
    year: '2024-2025'
  },
  {
    id: 'group3',
    name: 'Nhóm Gamma',
    topic: 'Website thương mại điện tử',
    members: [
      { id: 'leader3', name: 'Bùi Thị H', role: 'leader' },
      { id: 'member6', name: 'Ngô Văn I', role: 'member' },
      { id: 'member7', name: 'Lý Thị K', role: 'member' },
      { id: 'member8', name: 'Trương Văn L', role: 'member' }
    ],
    teacherId: 'teacher1',
    semester: 'HK1',
    year: '2024-2025'
  }
];

// Mock data for Kanban boards by group
const mockKanbanData: Record<string, Column[]> = {
  group1: [
    {
      id: 'todo',
      title: 'Cần làm',
      color: 'bg-gray-100',
      tasks: [
        {
          id: '1',
          title: 'Phân tích yêu cầu hệ thống',
          description: 'Thu thập và phân tích các yêu cầu chức năng cho hệ thống quản lý thư viện',
          assignee: { name: 'Nguyễn Văn A', avatar: '', id: 'leader1' },
          dueDate: '2024-01-15',
          priority: 'high',
          comments: 3,
          attachments: 2,
          labels: ['Analysis', 'Documentation'],
          createdBy: 'leader1',
          status: 'todo'
        },
        {
          id: '2', 
          title: 'Thiết kế cơ sở dữ liệu',
          description: 'Thiết kế ERD và các bảng cơ sở dữ liệu',
          assignee: { name: 'Trần Thị B', avatar: '', id: 'member1' },
          dueDate: '2024-01-20',
          priority: 'medium',
          comments: 1,
          attachments: 0,
          labels: ['Database', 'Design'],
          createdBy: 'leader1',
          status: 'todo'
        }
      ]
    },
    {
      id: 'doing',
      title: 'Đang làm',
      color: 'bg-blue-100',
      tasks: [
        {
          id: '3',
          title: 'Phát triển API Authentication',
          description: 'Xây dựng hệ thống đăng nhập và phân quyền người dùng',
          assignee: { name: 'Lê Văn C', avatar: '', id: 'member2' },
          dueDate: '2024-01-18',
          priority: 'high',
          comments: 5,
          attachments: 3,
          labels: ['Backend', 'Security'],
          createdBy: 'leader1',
          status: 'doing'
        }
      ]
    },
    {
      id: 'review',
      title: 'Đang review',
      color: 'bg-yellow-100',
      tasks: [
        {
          id: '4',
          title: 'Giao diện quản lý sách',
          description: 'Frontend cho module quản lý thông tin sách',
          assignee: { name: 'Phạm Thị D', avatar: '', id: 'member3' },
          dueDate: '2024-01-12',
          priority: 'medium',
          comments: 2,
          attachments: 1,
          labels: ['Frontend', 'UI/UX'],
          createdBy: 'leader1',
          status: 'review'
        }
      ]
    },
    {
      id: 'done',
      title: 'Hoàn thành',
      color: 'bg-green-100',
      tasks: [
        {
          id: '5',
          title: 'Setup môi trường phát triển',
          description: 'Cài đặt và cấu hình các công cụ phát triển',
          assignee: { name: 'Nguyễn Văn A', avatar: '', id: 'leader1' },
          dueDate: '2024-01-05',
          priority: 'low',
          comments: 1,
          attachments: 0,
          labels: ['Setup', 'Environment'],
          createdBy: 'leader1',
          status: 'done'
        }
      ]
    }
  ],
  group2: [
    {
      id: 'todo',
      title: 'Cần làm',
      color: 'bg-gray-100',
      tasks: [
        {
          id: '6',
          title: 'Thiết kế UI/UX mobile app',
          description: 'Tạo wireframe và mockup cho ứng dụng mobile',
          assignee: { name: 'Hoàng Văn E', avatar: '', id: 'leader2' },
          dueDate: '2024-01-16',
          priority: 'high',
          comments: 2,
          attachments: 1,
          labels: ['Design', 'Mobile'],
          createdBy: 'leader2',
          status: 'todo'
        }
      ]
    },
    {
      id: 'doing',
      title: 'Đang làm',
      color: 'bg-blue-100',
      tasks: [
        {
          id: '7',
          title: 'Phát triển API backend',
          description: 'Xây dựng REST API cho ứng dụng mobile',
          assignee: { name: 'Đỗ Thị F', avatar: '', id: 'member4' },
          dueDate: '2024-01-22',
          priority: 'high',
          comments: 3,
          attachments: 0,
          labels: ['Backend', 'API'],
          createdBy: 'leader2',
          status: 'doing'
        }
      ]
    },
    {
      id: 'review',
      title: 'Đang review',
      color: 'bg-yellow-100',
      tasks: []
    },
    {
      id: 'done',
      title: 'Hoàn thành',
      color: 'bg-green-100',
      tasks: [
        {
          id: '8',
          title: 'Nghiên cứu công nghệ',
          description: 'Tìm hiểu React Native và Node.js',
          assignee: { name: 'Vũ Văn G', avatar: '', id: 'member5' },
          dueDate: '2024-01-10',
          priority: 'medium',
          comments: 1,
          attachments: 2,
          labels: ['Research', 'Technology'],
          createdBy: 'leader2',
          status: 'done'
        }
      ]
    }
  ],
  group3: [
    {
      id: 'todo',
      title: 'Cần làm',
      color: 'bg-gray-100',
      tasks: [
        {
          id: '9',
          title: 'Phân tích yêu cầu e-commerce',
          description: 'Khảo sát và phân tích các tính năng cần thiết',
          assignee: { name: 'Bùi Thị H', avatar: '', id: 'leader3' },
          dueDate: '2024-01-14',
          priority: 'high',
          comments: 0,
          attachments: 0,
          labels: ['Analysis', 'E-commerce'],
          createdBy: 'leader3',
          status: 'todo'
        }
      ]
    },
    {
      id: 'doing',
      title: 'Đang làm',
      color: 'bg-blue-100',
      tasks: []
    },
    {
      id: 'review',
      title: 'Đang review',
      color: 'bg-yellow-100',
      tasks: []
    },
    {
      id: 'done',
      title: 'Hoàn thành',
      color: 'bg-green-100',
      tasks: []
    }
  ]
};

const priorityColors = {
  low: 'bg-green-500',
  medium: 'bg-yellow-500', 
  high: 'bg-red-500'
};

const priorityLabels = {
  low: 'Thấp',
  medium: 'Trung bình',
  high: 'Cao'
};

export function KanbanBoard() {
  const [selectedGroup, setSelectedGroup] = useState<Group | null>(null);
  const [groups] = useState<Group[]>(mockGroups);
  const [columns, setColumns] = useState<Column[]>([]);
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);
  const [draggedFrom, setDraggedFrom] = useState<string | null>(null);
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [isEditTaskOpen, setIsEditTaskOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'medium' as Task['priority'],
    dueDate: '',
    columnId: 'todo'
  });
  const { user } = useAuth();
  
  // Mock user roles - in real app this would come from context/API
  const currentUserRole = user?.role === 'teacher' ? 'teacher' : 'leader'; // 'teacher', 'leader' or 'member'
  const currentUserId = user?.id || 'teacher1';

  // Load kanban data when group is selected
  React.useEffect(() => {
    if (selectedGroup) {
      const groupData = mockKanbanData[selectedGroup.id] || [];
      setColumns(groupData);
    }
  }, [selectedGroup]);

  const handleDragStart = (task: Task, columnId: string) => {
    setDraggedTask(task);
    setDraggedFrom(columnId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault();
    
    if (!draggedTask || !draggedFrom || draggedFrom === targetColumnId) {
      setDraggedTask(null);
      setDraggedFrom(null);
      return;
    }

    // Prevent moving completed tasks
    if (draggedTask.status === 'done') {
      toast.error('Không thể di chuyển công việc đã hoàn thành');
      setDraggedTask(null);
      setDraggedFrom(null);
      return;
    }

    // Prevent moving tasks that are being worked on by someone else
    if (draggedTask.assignee?.id && draggedTask.assignee.id !== currentUserId && draggedFrom === 'doing') {
      toast.error('Không thể di chuyển công việc đang được thực hiện bởi thành viên khác');
      setDraggedTask(null);
      setDraggedFrom(null);
      return;
    }

    setColumns(prevColumns => {
      const newColumns = [...prevColumns];
      
      // Remove task from source column
      const sourceColumn = newColumns.find(col => col.id === draggedFrom);
      if (sourceColumn) {
        sourceColumn.tasks = sourceColumn.tasks.filter(task => task.id !== draggedTask.id);
      }
      
      // Add task to target column with updated status
      const targetColumn = newColumns.find(col => col.id === targetColumnId);
      if (targetColumn) {
        const updatedTask = { ...draggedTask, status: targetColumnId as Task['status'] };
        targetColumn.tasks.push(updatedTask);
      }
      
      return newColumns;
    });

    setDraggedTask(null);
    setDraggedFrom(null);
  };

  const handleAddTask = () => {
    if (currentUserRole !== 'leader' && currentUserRole !== 'teacher') {
      toast.error('Chỉ có nhóm trưởng hoặc giảng viên mới có thể tạo công việc mới');
      return;
    }

    if (!newTask.title.trim()) return;

    const task: Task = {
      id: Date.now().toString(),
      title: newTask.title,
      description: newTask.description,
      priority: newTask.priority,
      dueDate: newTask.dueDate || undefined,
      comments: 0,
      attachments: 0,
      assignee: { name: user?.name || 'Bạn', avatar: '', id: currentUserId },
      createdBy: currentUserId,
      status: newTask.columnId as Task['status']
    };

    setColumns(prevColumns => {
      const newColumns = [...prevColumns];
      const targetColumn = newColumns.find(col => col.id === newTask.columnId);
      if (targetColumn) {
        targetColumn.tasks.push(task);
      }
      return newColumns;
    });

    setNewTask({
      title: '',
      description: '',
      priority: 'medium',
      dueDate: '',
      columnId: 'todo'
    });
    setIsAddTaskOpen(false);
    toast.success('Đã tạo công việc mới thành công');
  };

  const canEditTask = (task: Task) => {
    // Only task creator (group leader) can edit
    if (task.createdBy !== currentUserId) return false;
    // Cannot edit if someone else is working on it
    if (task.status === 'doing' && task.assignee?.id !== currentUserId) return false;
    // Cannot edit completed tasks
    if (task.status === 'done') return false;
    return true;
  };

  const canDeleteTask = (task: Task) => {
    // Teachers can delete any task
    if (currentUserRole === 'teacher') return true;
    // Only task creator (group leader) can delete
    if (task.createdBy !== currentUserId) return false;
    // Cannot delete completed tasks
    if (task.status === 'done') return false;
    // NEW RULE: Cannot delete if someone is working on it (status 'doing')
    if (task.status === 'doing') return false;
    return true;
  };

  const handleEditTask = (taskId: string) => {
    const task = columns.flatMap(col => col.tasks).find(t => t.id === taskId);
    if (!task) return;
    
    if (!canEditTask(task)) {
      toast.error('Không thể chỉnh sửa công việc này');
      return;
    }
    
    setEditingTask(task);
    setNewTask({
      title: task.title,
      description: task.description,
      priority: task.priority,
      dueDate: task.dueDate || '',
      columnId: task.status
    });
    setIsEditTaskOpen(true);
  };

  const handleUpdateTask = () => {
    if (!editingTask || !newTask.title.trim()) return;

    const isTaskBeingWorkedOn = editingTask.status === 'doing' && editingTask.assignee?.id && editingTask.assignee.id !== currentUserId;
    
    setColumns(prevColumns => {
      const newColumns = [...prevColumns];
      
      // Remove old task
      newColumns.forEach(col => {
        col.tasks = col.tasks.filter(t => t.id !== editingTask.id);
      });
      
      // Add updated task to new column
      const targetColumn = newColumns.find(col => col.id === newTask.columnId);
      if (targetColumn) {
        const updatedTask: Task = {
          ...editingTask,
          title: newTask.title,
          description: newTask.description,
          priority: newTask.priority,
          dueDate: newTask.dueDate || undefined,
          status: newTask.columnId as Task['status']
        };
        targetColumn.tasks.push(updatedTask);
      }
      
      return newColumns;
    });

    // Notify student if task was being worked on by them and teacher modified it
    if (isTaskBeingWorkedOn && currentUserRole === 'teacher') {
      toast.success(`Đã cập nhật công việc và thông báo cho sinh viên ${editingTask.assignee?.name}`);
    } else {
      toast.success('Đã cập nhật công việc thành công');
    }

    setEditingTask(null);
    setIsEditTaskOpen(false);
    setNewTask({
      title: '',
      description: '',
      priority: 'medium',
      dueDate: '',
      columnId: 'todo'
    });
  };

  const handleDeleteTask = (taskId: string) => {
    const task = columns.flatMap(col => col.tasks).find(t => t.id === taskId);
    if (!task) return;
    
    if (!canDeleteTask(task)) {
      if (task.status === 'doing') {
        toast.error('Không thể xóa công việc đang được thực hiện');
      } else {
        toast.error('Không thể xóa công việc này');
      }
      return;
    }
    
    setColumns(prev => prev.map(col => ({
      ...col,
      tasks: col.tasks.filter(t => t.id !== taskId)
    })));
    toast.success('Đã xóa công việc');
  };

  const TaskCard = ({ task, columnId }: { task: Task; columnId: string }) => (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -2 }}
      draggable={task.status !== 'done'}
      onDragStart={() => handleDragStart(task, columnId)}
      className={`bg-white rounded-lg border shadow-sm hover:shadow-md transition-all ${
        task.status === 'done' ? 'cursor-default opacity-75' : 'cursor-move'
      }`}
    >
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h4 className="font-medium text-sm">{task.title}</h4>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                <MoreVertical className="size-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem 
                onClick={() => handleEditTask(task.id)}
                disabled={!canEditTask(task)}
              >
                <Edit className="size-3 mr-2" />
                Chỉnh sửa
              </DropdownMenuItem>
              <DropdownMenuItem 
                className="text-destructive"
                onClick={() => handleDeleteTask(task.id)}
                disabled={!canDeleteTask(task)}
              >
                <Trash2 className="size-3 mr-2" />
                Xóa
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
          {task.description}
        </p>

        <div className="flex flex-wrap gap-1 mb-3">
          {task.labels?.map((label) => (
            <Badge key={label} variant="secondary" className="text-xs">
              {label}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {task.assignee && (
              <Avatar className="size-6">
                <AvatarImage src={task.assignee.avatar} />
                <AvatarFallback className="text-xs">
                  {task.assignee.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
            )}
            <div className={`size-2 rounded-full ${priorityColors[task.priority]}`} />
          </div>

          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
            {task.dueDate && (
              <div className="flex items-center">
                <Calendar className="size-3 mr-1" />
                {new Date(task.dueDate).toLocaleDateString('vi-VN')}
              </div>
            )}
            {task.comments > 0 && (
              <div className="flex items-center">
                <MessageCircle className="size-3 mr-1" />
                {task.comments}
              </div>
            )}
            {task.attachments > 0 && (
              <div className="flex items-center">
                <Paperclip className="size-3 mr-1" />
                {task.attachments}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );

  // Group Selection Component
  const GroupSelectionView = () => (
    <div className="h-full">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Bảng công việc Kanban</h1>
        <p className="text-muted-foreground">Chọn nhóm để xem và quản lý tiến độ công việc</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((group) => (
          <motion.div
            key={group.id}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedGroup(group)}
            className="bg-white rounded-lg border shadow-sm hover:shadow-md transition-all cursor-pointer"
          >
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{group.name}</CardTitle>
                    <CardDescription className="flex items-center">
                      <BookOpen className="size-4 mr-2" />
                      {group.topic}
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {group.semester} {group.year}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="size-4 mr-2" />
                      {group.members.length} thành viên
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <GraduationCap className="size-4 mr-2" />
                      Nhóm trưởng: {group.members.find(m => m.role === 'leader')?.name}
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {group.members.map((member) => (
                      <Badge 
                        key={member.id} 
                        variant={member.role === 'leader' ? 'default' : 'secondary'} 
                        className="text-xs"
                      >
                        {member.name}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );

  // If no group selected, show group selection
  if (!selectedGroup) {
    return <GroupSelectionView />;
  }

  return (
    <div className="h-full">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <Button 
            variant="outline" 
            onClick={() => setSelectedGroup(null)}
            className="flex items-center"
          >
            <ArrowLeft className="size-4 mr-2" />
            Về danh sách nhóm
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{selectedGroup.name} - Bảng công việc</h1>
            <p className="text-muted-foreground">{selectedGroup.topic}</p>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <Dialog open={isAddTaskOpen} onOpenChange={setIsAddTaskOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="size-4 mr-2" />
                Thêm công việc
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Tạo công việc mới</DialogTitle>
                <DialogDescription>
                  Thêm công việc mới vào bảng Kanban của nhóm {selectedGroup.name}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Tiêu đề</Label>
                  <Input
                    id="title"
                    value={newTask.title}
                    onChange={(e) => setNewTask(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Nhập tiêu đề công việc..."
                  />
                </div>
                <div>
                  <Label htmlFor="description">Mô tả</Label>
                  <Textarea
                    id="description"
                    value={newTask.description}
                    onChange={(e) => setNewTask(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Mô tả chi tiết công việc..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="priority">Độ ưu tiên</Label>
                    <Select 
                      value={newTask.priority} 
                      onValueChange={(value: Task['priority']) => 
                        setNewTask(prev => ({ ...prev, priority: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Thấp</SelectItem>
                        <SelectItem value="medium">Trung bình</SelectItem>
                        <SelectItem value="high">Cao</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="column">Cột</Label>
                    <Select 
                      value={newTask.columnId}
                      onValueChange={(value) => setNewTask(prev => ({ ...prev, columnId: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {columns.map(column => (
                          <SelectItem key={column.id} value={column.id}>
                            {column.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="dueDate">Hạn hoàn thành</Label>
                  <Input
                    id="dueDate"
                    type="date"
                    value={newTask.dueDate}
                    onChange={(e) => setNewTask(prev => ({ ...prev, dueDate: e.target.value }))}
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsAddTaskOpen(false)}>
                    Hủy
                  </Button>
                  <Button onClick={handleAddTask}>
                    Tạo công việc
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Edit Task Dialog */}
          <Dialog open={isEditTaskOpen} onOpenChange={setIsEditTaskOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Chỉnh sửa công việc</DialogTitle>
                <DialogDescription>
                  Cập nhật thông tin công việc trong nhóm {selectedGroup.name}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="edit-title">Tiêu đề</Label>
                  <Input
                    id="edit-title"
                    value={newTask.title}
                    onChange={(e) => setNewTask(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Nhập tiêu đề công việc..."
                  />
                </div>
                <div>
                  <Label htmlFor="edit-description">Mô tả</Label>
                  <Textarea
                    id="edit-description"
                    value={newTask.description}
                    onChange={(e) => setNewTask(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Mô tả chi tiết công việc..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-priority">Độ ưu tiên</Label>
                    <Select 
                      value={newTask.priority} 
                      onValueChange={(value: Task['priority']) => 
                        setNewTask(prev => ({ ...prev, priority: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Thấp</SelectItem>
                        <SelectItem value="medium">Trung bình</SelectItem>
                        <SelectItem value="high">Cao</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="edit-column">Cột</Label>
                    <Select 
                      value={newTask.columnId}
                      onValueChange={(value) => setNewTask(prev => ({ ...prev, columnId: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {columns.map(column => (
                          <SelectItem key={column.id} value={column.id}>
                            {column.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="edit-dueDate">Hạn hoàn thành</Label>
                  <Input
                    id="edit-dueDate"
                    type="date"
                    value={newTask.dueDate}
                    onChange={(e) => setNewTask(prev => ({ ...prev, dueDate: e.target.value }))}
                  />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsEditTaskOpen(false)}>
                    Hủy
                  </Button>
                  <Button onClick={handleUpdateTask}>
                    Cập nhật
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Group Info Bar */}
      <div className="bg-muted/50 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div>
              <div className="flex items-center text-sm font-medium">
                <Users className="size-4 mr-2" />
                Thành viên: {selectedGroup.members.map(m => m.name).join(', ')}
              </div>
            </div>
          </div>
          <Badge variant="outline">
            {selectedGroup.semester} {selectedGroup.year}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-[calc(100vh-280px)]">
        {columns.map((column) => (
          <div
            key={column.id}
            className="flex flex-col"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, column.id)}
          >
            <div className={`${column.color} rounded-lg p-4 mb-4`}>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{column.title}</h3>
                <Badge variant="secondary" className="text-xs">
                  {column.tasks.length}
                </Badge>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto">
              <AnimatePresence>
                {column.tasks.map((task) => (
                  <TaskCard key={task.id} task={task} columnId={column.id} />
                ))}
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
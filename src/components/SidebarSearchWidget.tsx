import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Clock, FileText, Users, BookOpen } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { useAuth } from './AuthContext';

interface SearchResult {
  id: string;
  title: string;
  type: 'topic' | 'user' | 'document' | 'group';
  description: string;
  timestamp?: string;
  badge?: string;
}

const mockSearchResults: SearchResult[] = [
  {
    id: '1',
    title: 'Hệ thống AI Chatbot cho Giáo dục',
    type: 'topic',
    description: 'Đề tài nghiên cứu và phát triển chatbot AI',
    timestamp: '2 ngày trước'
  },
  {
    id: '2',
    title: 'Nguyễn Văn An',
    type: 'user',
    description: 'Sinh viên năm 4 - CNTT',
    badge: 'Online'
  },
  {
    id: '3',
    title: 'Báo cáo tiến độ tuần 5',
    type: 'document',
    description: 'Tài liệu báo cáo dự án AI Chatbot',
    timestamp: '1 tuần trước'
  },
  {
    id: '4',
    title: 'Nhóm AI Research',
    type: 'group',
    description: '5 thành viên đang hoạt động',
    badge: '3 online'
  }
];

const typeIcons = {
  topic: BookOpen,
  user: Users,
  document: FileText,
  group: Users
};

const typeLabels = {
  topic: 'Đề tài',
  user: 'Người dùng',
  document: 'Tài liệu',
  group: 'Nhóm'
};

const typeColors = {
  topic: 'bg-blue-100 text-blue-800',
  user: 'bg-green-100 text-green-800',
  document: 'bg-orange-100 text-orange-800',
  group: 'bg-purple-100 text-purple-800'
};

interface SidebarSearchWidgetProps {
  collapsed?: boolean;
}

export function SidebarSearchWidget({ collapsed = false }: SidebarSearchWidgetProps) {
  const [query, setQuery] = useState('');
  const [isActive, setIsActive] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const { user } = useAuth();

  const handleSearch = (value: string) => {
    setQuery(value);
    if (value.trim()) {
      // Simulate search
      const filtered = mockSearchResults.filter(result =>
        result.title.toLowerCase().includes(value.toLowerCase()) ||
        result.description.toLowerCase().includes(value.toLowerCase())
      );
      setResults(filtered);
      setIsActive(true);
    } else {
      setResults([]);
      setIsActive(false);
    }
  };

  if (collapsed) {
    return (
      <div className="px-2 py-2">
        <Button
          variant="ghost"
          size="sm"
          className="w-full p-2"
          onClick={() => {
            // Could trigger a global search modal
          }}
        >
          <Search className="size-4" />
        </Button>
      </div>
    );
  }

  return (
    <div className="px-4 py-3 border-b border-sidebar-border">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-sidebar-foreground/50" />
        <Input
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Tìm kiếm..."
          className="pl-10 bg-sidebar-accent/50 border-sidebar-border focus:bg-background"
          onFocus={() => setIsActive(query.trim().length > 0)}
          onBlur={() => setTimeout(() => setIsActive(false), 200)}
        />
      </div>

      {/* Search Results */}
      {isActive && results.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute left-4 right-4 top-full mt-2 z-50"
        >
          <Card className="shadow-lg border-sidebar-border">
            <CardContent className="p-2 max-h-64 overflow-auto">
              <div className="space-y-1">
                {results.slice(0, 5).map((result) => {
                  const Icon = typeIcons[result.type];
                  return (
                    <motion.button
                      key={result.id}
                      whileHover={{ x: 4 }}
                      className="w-full flex items-start space-x-3 p-2 rounded-md hover:bg-sidebar-accent text-left transition-colors"
                      onClick={() => {
                        setIsActive(false);
                        setQuery('');
                      }}
                    >
                      <div className="flex-shrink-0 mt-0.5">
                        <Icon className="size-4 text-sidebar-foreground/70" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium text-sidebar-foreground truncate">
                            {result.title}
                          </span>
                          <Badge className={`text-xs ${typeColors[result.type]}`}>
                            {typeLabels[result.type]}
                          </Badge>
                          {result.badge && (
                            <Badge variant="secondary" className="text-xs">
                              {result.badge}
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-sidebar-foreground/60 truncate">
                          {result.description}
                        </p>
                        {result.timestamp && (
                          <div className="flex items-center space-x-1 mt-1">
                            <Clock className="size-3 text-sidebar-foreground/50" />
                            <span className="text-xs text-sidebar-foreground/50">
                              {result.timestamp}
                            </span>
                          </div>
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
              {results.length > 5 && (
                <div className="border-t border-sidebar-border mt-2 pt-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full text-xs"
                    onClick={() => setIsActive(false)}
                  >
                    Xem thêm {results.length - 5} kết quả
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* No Results */}
      {isActive && query.trim() && results.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute left-4 right-4 top-full mt-2 z-50"
        >
          <Card className="shadow-lg border-sidebar-border">
            <CardContent className="p-4 text-center">
              <Search className="size-8 text-sidebar-foreground/30 mx-auto mb-2" />
              <p className="text-sm text-sidebar-foreground/60">
                Không tìm thấy kết quả cho "{query}"
              </p>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
import React, { useState } from 'react';
import { Menu, Search } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ProfessionalSidebar } from './ProfessionalSidebar';
import { MobileSidebar } from './MobileSidebar';
import { HeaderActionButtons } from './HeaderActionButtons';
import { useAuth } from './AuthContext';

interface NewLayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onPageChange: (page: string) => void;
  onNavigate?: (page: string) => void;
}

export function NewLayout({ 
  children, 
  currentPage, 
  onPageChange, 
  onNavigate 
}: NewLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <ProfessionalSidebar
          currentPage={currentPage}
          onPageChange={onPageChange}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      </div>

      {/* Mobile Sidebar */}
      <MobileSidebar
        isOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
        currentPage={currentPage}
        onPageChange={onPageChange}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="h-16 bg-card border-b border-border flex items-center justify-between px-4 lg:px-6">
          <div className="flex items-center space-x-4">
            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setMobileSidebarOpen(true)}
            >
              <Menu className="size-4" />
            </Button>

            {/* Desktop Sidebar Toggle */}
            <Button
              variant="ghost"
              size="sm"
              className="hidden lg:flex"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            >
              <Menu className="size-4" />
            </Button>

            {/* Search - Hidden on mobile to save space */}
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
              <Input
                placeholder="Tìm kiếm trong hệ thống..."
                className="w-80 pl-10"
              />
            </div>
          </div>

          {/* Header Actions */}
          <HeaderActionButtons onNavigate={onNavigate || onPageChange} />
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          <div className="max-w-full">
            {children}
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-border bg-card px-4 lg:px-6 py-3">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center space-x-4">
              <span>© 2024 ThesisManager</span>
              <span>•</span>
              <span>Phiên bản 2.1.0</span>
            </div>
            <div className="flex items-center space-x-4">
              <span>Người dùng: {user?.name}</span>
              <span>•</span>
              <span>Vai trò: {user?.role}</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
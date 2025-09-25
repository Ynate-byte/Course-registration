import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NewLayout } from './components/NewLayout';
import { Dashboard } from './components/Dashboard';
import { KanbanBoard } from './components/KanbanBoard';
import { TopicManagement } from './components/TopicManagement';
import { ReportsAnalytics } from './components/ReportsAnalytics';
import { StudentWorkflow } from './components/StudentWorkflow';
import { TeacherWorkflow } from './components/TeacherWorkflow';
import { AdminWorkflow } from './components/AdminWorkflow';
import { CompanyWorkflow } from './components/CompanyWorkflow';
import { LoginPage } from './components/LoginPage';
import { RolePermissions } from './components/RolePermissions';
import { RoleBasedNavigation } from './components/RoleBasedNavigation';
import { NotificationCenter } from './components/NotificationCenter';
import { UserProfile } from './components/UserProfile';
import { SystemSettings } from './components/SystemSettings';
import { MyTopics } from './components/MyTopics';
import { AllTopics } from './components/AllTopics';
import { TopicApproval } from './components/TopicApproval';
import { GroupManagement } from './components/GroupManagement';
import { ProgressReports } from './components/ProgressReports';
import { WeeklyReports } from './components/WeeklyReports';
import { Statistics } from './components/Statistics';
import { Evaluations } from './components/Evaluations';
import { Messages } from './components/Messages';
import { SystemLogs } from './components/SystemLogs';
import { TopicRegistration } from './components/TopicRegistration';
import { UserFeedback } from './components/UserFeedback';
import { FeedbackForm } from './components/FeedbackForm';
import { AuthProvider, useAuth } from './components/AuthContext';
import { Toaster } from './components/ui/sonner';

type Page = 'dashboard' | 'workflow' | 'topics' | 'topic-registration' | 'my-topics' | 'all-topics' | 'topic-approval' | 'kanban' | 'groups' | 
          'reports' | 'progress-reports' | 'weekly-reports' | 'statistics' | 'evaluations' | 
          'messages' | 'profile' | 'permissions' | 'settings' | 'logs' | 'feedback' | 'user-feedback';

const pageVariants = {
  initial: { opacity: 0, x: 20 },
  in: { opacity: 1, x: 0 },
  out: { opacity: 0, x: -20 }
};

const pageTransition = {
  type: "tween",
  ease: "anticipate",
  duration: 0.3
};

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const { user } = useAuth();

  // If user is not logged in, show login page
  if (!user) {
    return <LoginPage />;
  }

  // Check if user has access to current page
  const hasAccess = (page: Page) => {
    const pagePermissions: Record<Page, ('student' | 'teacher' | 'admin' | 'company')[]> = {
      dashboard: ['student', 'teacher', 'admin', 'company'],
      workflow: ['student', 'teacher', 'admin', 'company'],
      topics: ['student', 'teacher', 'admin', 'company'],
      'topic-registration': ['student'],
      'my-topics': ['student', 'teacher', 'company'],
      'all-topics': ['admin', 'teacher'],
      'topic-approval': ['admin'],
      kanban: ['student', 'teacher', 'company'],
      groups: ['student', 'teacher', 'admin'],
      reports: ['teacher', 'admin', 'company'],
      'progress-reports': ['teacher', 'admin', 'company'],
      'weekly-reports': ['teacher', 'admin'],
      statistics: ['admin'],
      evaluations: ['teacher', 'admin'],
      messages: ['student', 'teacher', 'admin', 'company'],
      profile: ['student', 'teacher', 'admin', 'company'],
      permissions: ['student', 'teacher', 'admin', 'company'],
      settings: ['student', 'teacher', 'admin', 'company'],
      logs: ['admin'],
      feedback: ['student', 'teacher', 'company'],
      'user-feedback': ['admin']
    };
    
    return pagePermissions[page]?.includes(user?.role || 'student') || false;
  };

  const renderCurrentPage = () => {
    // Check access permission
    if (!hasAccess(currentPage)) {
      const pagePermissions: Record<Page, ('student' | 'teacher' | 'admin' | 'company')[]> = {
        dashboard: ['student', 'teacher', 'admin', 'company'],
        workflow: ['student', 'teacher', 'admin', 'company'],
        topics: ['student', 'teacher', 'admin', 'company'],
        'topic-registration': ['student'],
        'my-topics': ['student', 'teacher', 'company'],
        'all-topics': ['admin', 'teacher'],
        'topic-approval': ['admin'],
        kanban: ['student', 'teacher', 'company'],
        groups: ['student', 'teacher', 'admin'],
        reports: ['teacher', 'admin', 'company'],
        'progress-reports': ['teacher', 'admin', 'company'],
        'weekly-reports': ['teacher', 'admin'],
        statistics: ['admin'],
        evaluations: ['teacher', 'admin'],
        messages: ['student', 'teacher', 'admin', 'company'],
        profile: ['student', 'teacher', 'admin', 'company'],
        permissions: ['student', 'teacher', 'admin', 'company'],
        settings: ['student', 'teacher', 'admin', 'company'],
        logs: ['admin'],
        feedback: ['student', 'teacher', 'company'],
        'user-feedback': ['admin']
      };
      
      return (
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-muted-foreground mb-4">
            Không có quyền truy cập
          </h2>
          <p className="text-muted-foreground mb-6">
            Bạn không có quyền truy cập vào trang này với vai tr�� hiện tại.
            <br />
            <span className="text-sm">
              Trang này yêu cầu vai trò: {pagePermissions[currentPage]?.join(', ')}
            </span>
          </p>
          <button
            onClick={() => setCurrentPage('dashboard')}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
          >
            Về Dashboard
          </button>
        </div>
      );
    }

    const pageContent = (() => {
      switch (currentPage) {
        case 'dashboard':
          return <Dashboard role={user?.role || 'student'} />;
        case 'topics':
          return <TopicManagement userRole={user?.role || 'student'} />;
        case 'topic-registration':
          return <TopicRegistration />;
        case 'my-topics':
          return <MyTopics userRole={user?.role || 'student'} />;
        case 'all-topics':
          return <AllTopics userRole={user?.role || 'student'} />;
        case 'topic-approval':
          return <TopicApproval />;
        case 'kanban':
          return <KanbanBoard />;
        case 'groups':
          return <GroupManagement userRole={user?.role || 'student'} />;
        case 'reports':
          return <ReportsAnalytics userRole={user?.role || 'student'} />;
        case 'progress-reports':
          return <ProgressReports userRole={user?.role || 'student'} />;
        case 'weekly-reports':
          return <WeeklyReports userRole={user?.role || 'student'} />;
        case 'statistics':
          return <Statistics />;
        case 'evaluations':
          return <Evaluations userRole={user?.role || 'student'} />;
        case 'messages':
          return <Messages userRole={user?.role || 'student'} />;
        case 'permissions':
          return <RolePermissions />;
        case 'profile':
          return <UserProfile />;
        case 'settings':
          return <SystemSettings />;
        case 'logs':
          return <SystemLogs />;
        case 'feedback':
          return <FeedbackForm />;
        case 'user-feedback':
          return <UserFeedback />;
        case 'workflow':
          switch (user?.role) {
            case 'student':
              return <StudentWorkflow />;
            case 'teacher':
              return <TeacherWorkflow />;
            case 'admin':
              return <AdminWorkflow />;
            case 'company':
              return <CompanyWorkflow />;
            default:
              return <StudentWorkflow />;
          }
        default:
          return <Dashboard role={user?.role || 'student'} />;
      }
    })();

    return (
      <motion.div
        key={currentPage}
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
        className="w-full"
      >
        {pageContent}
      </motion.div>
    );
  };

  return (
    <NewLayout 
      currentPage={currentPage}
      onPageChange={setCurrentPage}
      onNavigate={setCurrentPage}
    >
      {/* Page Content */}
      <AnimatePresence mode="wait">
        {renderCurrentPage()}
      </AnimatePresence>
    </NewLayout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
      <Toaster />
    </AuthProvider>
  );
}
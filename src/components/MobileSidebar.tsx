import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { Button } from './ui/button';
import { ProfessionalSidebar } from './ProfessionalSidebar';

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function MobileSidebar({ 
  isOpen, 
  onClose, 
  currentPage, 
  onPageChange 
}: MobileSidebarProps) {
  
  const handlePageChange = (page: string) => {
    onPageChange(page);
    onClose(); // Auto-close on mobile after navigation
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
          
          {/* Sidebar */}
          <motion.div
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed left-0 top-0 z-50 h-full w-80 lg:hidden"
          >
            <ProfessionalSidebar
              currentPage={currentPage}
              onPageChange={handlePageChange}
              collapsed={false}
              onToggle={onClose}
            />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
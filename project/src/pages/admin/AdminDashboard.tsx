import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminHeader from '../../components/admin/AdminHeader';
import ProjectsManager from '../../components/admin/ProjectsManager';
import SkillsManager from '../../components/admin/SkillsManager';
import ExperienceManager from '../../components/admin/ExperienceManager';
import MessagesManager from '../../components/admin/MessagesManager';
import AdminOverview from '../../components/admin/AdminOverview';

const AdminDashboard: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex-1 flex flex-col lg:ml-64">
        <AdminHeader onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="flex-1 p-6">
          <Routes>
            <Route path="/" element={<AdminOverview />} />
            <Route path="/projects" element={<ProjectsManager />} />
            <Route path="/skills" element={<SkillsManager />} />
            <Route path="/experience" element={<ExperienceManager />} />
            <Route path="/messages" element={<MessagesManager />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
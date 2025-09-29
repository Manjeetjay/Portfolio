import React, { useState, useEffect } from 'react';
import { FolderOpen, Award, Briefcase, MessageSquare, TrendingUp } from 'lucide-react';
import { portfolioService } from '../../services/supabaseClient';
import LoadingSpinner from '../common/LoadingSpinner';

const AdminOverview: React.FC = () => {
  const [stats, setStats] = useState({
    projects: 0,
    skills: 0,
    experience: 0,
    messages: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [projects, skills, experience, messages] = await Promise.all([
          portfolioService.getProjects(),
          portfolioService.getSkills(),
          portfolioService.getExperience(),
          portfolioService.getMessages()
        ]);

        setStats({
          projects: projects?.length || 0,
          skills: skills?.length || 0,
          experience: experience?.length || 0,
          messages: messages?.length || 0
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statItems = [
    {
      name: 'Projects',
      value: stats.projects,
      icon: FolderOpen,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      name: 'Skills',
      value: stats.skills,
      icon: Award,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100'
    },
    {
      name: 'Experience',
      value: stats.experience,
      icon: Briefcase,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      name: 'Messages',
      value: stats.messages,
      icon: MessageSquare,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your portfolio.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statItems.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.name} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{item.name}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{item.value}</p>
                </div>
                <div className={`w-12 h-12 ${item.bgColor} rounded-lg flex items-center justify-center`}>
                  <Icon className={`h-6 w-6 ${item.color}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-4">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Quick Stats</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">Total Content Items</span>
              <span className="font-medium">{stats.projects + stats.skills + stats.experience}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">Unread Messages</span>
              <span className="font-medium text-orange-600">{stats.messages}</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-emerald-600 rounded-xl p-6 text-white">
          <h3 className="text-lg font-semibold mb-2">Portfolio Status</h3>
          <p className="text-blue-100 mb-4">
            Your portfolio is looking great! Keep adding new projects and updating your skills.
          </p>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200"
          >
            View Live Site
          </a>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;
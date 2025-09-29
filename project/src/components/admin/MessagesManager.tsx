import React, { useState, useEffect } from 'react';
import { Mail, Trash2, Calendar } from 'lucide-react';
import { portfolioService } from '../../services/supabaseClient';
import { showToast } from '../common/Toaster';
import LoadingSpinner from '../common/LoadingSpinner';

interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
}

const MessagesManager: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const data = await portfolioService.getMessages();
      setMessages(data || []);
    } catch (error) {
      showToast('Failed to load messages', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return;

    try {
      await portfolioService.deleteMessage(id);
      showToast('Message deleted successfully!', 'success');
      fetchMessages();
    } catch (error) {
      showToast('Failed to delete message', 'error');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Messages</h1>
        <div className="text-sm text-gray-600">
          {messages.length} total messages
        </div>
      </div>

      {messages.length === 0 ? (
        <div className="text-center py-12">
          <Mail className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No messages yet</h3>
          <p className="text-gray-600">Messages from your contact form will appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{message.name}</h3>
                    <a
                      href={`mailto:${message.email}`}
                      className="text-blue-600 hover:text-blue-700 text-sm"
                    >
                      {message.email}
                    </a>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-sm text-gray-500 mb-4">
                    <Calendar className="h-4 w-4" />
                    <span>{formatDate(message.created_at)}</span>
                  </div>
                </div>
                
                <button
                  onClick={() => handleDelete(message.id)}
                  className="text-gray-600 hover:text-red-600 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700 leading-relaxed">{message.message}</p>
              </div>
              
              <div className="mt-4 flex space-x-3">
                <a
                  href={`mailto:${message.email}?subject=Re: Portfolio Contact&body=Hi ${message.name},%0D%0A%0D%0AThank you for reaching out!%0D%0A%0D%0ABest regards`}
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 text-sm"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Reply
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MessagesManager;
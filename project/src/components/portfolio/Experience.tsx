import React, { useState, useEffect } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { portfolioService } from '../../services/supabaseClient';
import LoadingSpinner from '../common/LoadingSpinner';

interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  start_date: string;
  end_date: string | null;
  description: string;
}

const Experience: React.FC = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchExperience = async () => {
      try {
        const data = await portfolioService.getExperience();
        setExperiences(data || []);
      } catch (err) {
        setError('Failed to load experience');
        console.error('Error fetching experience:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchExperience();
  }, []);

  if (loading) {
    return (
      <section id="experience" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <LoadingSpinner />
            <p className="text-gray-600 mt-4">Loading experience...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="experience" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-red-600">{error}</p>
          </div>
        </div>
      </section>
    );
  }

  // Show placeholder if no experience
  if (experiences.length === 0) {
    experiences.push(
      {
        id: '1',
        title: 'Senior Full Stack Developer',
        company: 'Tech Innovations Inc.',
        location: 'San Francisco, CA',
        start_date: '2022-01-01',
        end_date: null,
        description: 'Lead development of scalable web applications using React, Node.js, and PostgreSQL. Mentored junior developers and collaborated with cross-functional teams to deliver high-quality software solutions.'
      },
      {
        id: '2',
        title: 'Full Stack Developer',
        company: 'Digital Solutions Ltd.',
        location: 'Remote',
        start_date: '2020-03-01',
        end_date: '2021-12-31',
        description: 'Developed and maintained multiple client-facing web applications. Implemented RESTful APIs and integrated third-party services. Improved application performance by 40% through code optimization.'
      },
      {
        id: '3',
        title: 'Frontend Developer',
        company: 'Creative Agency',
        location: 'New York, NY',
        start_date: '2018-06-01',
        end_date: '2020-02-29',
        description: 'Created responsive and interactive user interfaces using React and modern CSS. Collaborated with designers to implement pixel-perfect designs and ensure excellent user experiences.'
      }
    );
  }

  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'Present';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short'
    });
  };

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            My <span className="text-blue-600">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            My professional journey and the experiences that shaped my career.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-blue-200"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={exp.id} className="relative">
                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg"></div>

                <div className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className="w-5/12"></div>
                  <div className="w-2/12 flex justify-center">
                    <div className="w-px h-24 bg-transparent"></div>
                  </div>
                  <div className="w-5/12">
                    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                      <div className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(exp.start_date)} - {formatDate(exp.end_date)}</span>
                      </div>
                      
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{exp.title}</h3>
                      
                      <div className="flex items-center space-x-2 text-blue-600 font-medium mb-2">
                        <span>{exp.company}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-sm text-gray-500 mb-4">
                        <MapPin className="h-4 w-4" />
                        <span>{exp.location}</span>
                      </div>
                      
                      <p className="text-gray-600 leading-relaxed">{exp.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/authContext';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [timeTracker, setTimeTracker] = useState({ hours: 1, minutes: 24, seconds: 8 });
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Enhanced projects data with more details
  const projects = [
    { 
      id: 1, 
      name: 'Drawing API Encodents', 
      status: 'new', 
      progress: 15, 
      team: 3, 
      deadline: '2024-02-15',
      priority: 'high'
    },
    { 
      id: 2, 
      name: 'Onboarding Flow', 
      status: 'in-progress', 
      progress: 65, 
      team: 5, 
      deadline: '2024-01-30',
      priority: 'medium'
    },
    { 
      id: 3, 
      name: 'Build Distributed', 
      status: 'in-progress', 
      progress: 42, 
      team: 4, 
      deadline: '2024-02-28',
      priority: 'high'
    },
    { 
      id: 4, 
      name: 'Optimize Page Load', 
      status: 'completed', 
      progress: 100, 
      team: 2, 
      deadline: '2024-01-25',
      priority: 'medium'
    },
    { 
      id: 5, 
      name: 'Create Browser Testing', 
      status: 'pending', 
      progress: 0, 
      team: 3, 
      deadline: '2024-03-10',
      priority: 'low'
    },
    { 
      id: 6, 
      name: 'Create the app', 
      status: 'new', 
      progress: 8, 
      team: 6, 
      deadline: '2024-03-15',
      priority: 'high'
    }
  ];

  const teamCollaboration = [
    { task: 'Adapted to Driff', user: 'Alex D.', time: '2h ago', avatar: 'A' },
    { task: 'Click a Project Inventory', user: 'Maria K.', time: '1h ago', avatar: 'M' },
    { task: 'Excludes Google', user: 'John S.', time: '45m ago', avatar: 'J' },
    { task: 'Interviews from Authenticate Teams', user: 'Sarah L.', time: '30m ago', avatar: 'S' },
    { task: 'Search Cloud/Simulator', user: 'Mike R.', time: '15m ago', avatar: 'M' },
    { task: 'Develop teams and their functionality', user: 'Emma W.', time: 'Just now', avatar: 'E' },
    { task: 'Check Chat Integration', user: 'David B.', time: '5m ago', avatar: 'D' },
    { task: 'Update Documentation', user: 'Lisa T.', time: '10m ago', avatar: 'L' }
  ];

  const analyticsData = [
    { day: 'Mon', value: 65 },
    { day: 'Tue', value: 45 },
    { day: 'Wed', value: 80 },
    { day: 'Thu', value: 35 },
    { day: 'Fri', value: 90 },
    { day: 'Sat', value: 55 },
    { day: 'Sun', value: 70 }
  ];

  const reminders = [
    { 
      title: 'Meeting with Arc Company', 
      time: '02:00 pm - 04:00 pm',
      type: 'meeting',
      participants: 5
    },
    { 
      title: 'Project Review Session', 
      time: '11:00 am - 12:00 pm',
      type: 'review',
      participants: 3
    },
    { 
      title: 'Client Demo Call', 
      time: '03:30 pm - 04:30 pm',
      type: 'demo',
      participants: 4
    },
    { 
      title: 'Team Standup', 
      time: '10:00 am - 10:30 am',
      type: 'standup',
      participants: 8
    }
  ];

  // Time tracker effect
  useEffect(() => {
    let interval;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimeTracker(prev => {
          let { hours, minutes, seconds } = prev;
          seconds++;
          if (seconds >= 60) {
            seconds = 0;
            minutes++;
          }
          if (minutes >= 60) {
            minutes = 0;
            hours++;
          }
          return { hours, minutes, seconds };
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const handleLogout = async () => {
    await logout();
  };

  const toggleTimer = () => {
    setIsTimerRunning(!isTimerRunning);
  };

  const formatTime = (time) => {
    return time.toString().padStart(2, '0');
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'new': return 'bg-blue-100 text-blue-800';
      case 'in-progress': return 'bg-purple-100 text-purple-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Enhanced Sidebar */}
      <div className={`fixed left-0 top-0 h-full bg-gradient-to-b from-white to-gray-50 shadow-2xl border-r border-gray-200 transition-all duration-300 ${
        sidebarCollapsed ? 'w-20' : 'w-64'
      }`}>
        {/* Header with User Info */}
        <div className="p-4 border-b border-gray-200 bg-white">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg flex-shrink-0">
              {user?.name?.charAt(0)}
            </div>
            {!sidebarCollapsed && (
              <div className="flex-1 min-w-0">
                <h1 className="text-lg font-bold text-gray-800 truncate">Dashboard</h1>
                <p className="text-xs text-gray-500 truncate">Pro Workspace</p>
              </div>
            )}
          </div>
          
          {/* Quick Stats */}
          {!sidebarCollapsed && (
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-3 border border-blue-200">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs text-gray-600">Active Projects</p>
                  <p className="text-sm font-bold text-gray-900">12</p>
                </div>
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
                  <span className="text-blue-600 text-sm">🔥</span>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Navigation */}
        <nav className="p-4 flex-1 overflow-y-auto sidebar-scroll">
          {/* Main Navigation */}
          <div className="mb-6">
            {!sidebarCollapsed && (
              <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center">
                <span className="w-1 h-4 bg-blue-500 rounded mr-2"></span>
                MAIN MENU
              </h2>
            )}
            <ul className="space-y-1">
              {[
                { name: 'Overview', icon: '📊', active: true },
                { name: 'Calendar', icon: '📅', badge: '3' },
                { name: 'Analytics', icon: '📈' },
                { name: 'Team', icon: '👥', badge: '12' },
                { name: 'Documents', icon: '📁' },
                { name: 'Reports', icon: '📋' }
              ].map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => setActiveTab(item.name.toLowerCase())}
                    className={`w-full flex items-center space-x-3 px-3 py-3 rounded-xl transition-all duration-200 group ${
                      activeTab === item.name.toLowerCase() || item.active
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg' 
                        : 'text-gray-600 hover:bg-white hover:text-gray-900 hover:shadow-md'
                    } ${sidebarCollapsed ? 'justify-center' : ''}`}
                  >
                    <span className="text-lg flex-shrink-0">{item.icon}</span>
                    {!sidebarCollapsed && (
                      <>
                        <span className="text-sm font-medium flex-1 text-left">{item.name}</span>
                        {item.badge && (
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            activeTab === item.name.toLowerCase() 
                              ? 'bg-white text-blue-600' 
                              : 'bg-blue-100 text-blue-600'
                          }`}>
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Projects Section */}
          {!sidebarCollapsed && (
            <div className="mb-6">
              <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center">
                <span className="w-1 h-4 bg-green-500 rounded mr-2"></span>
                PROJECTS
              </h2>
              <ul className="space-y-1">
                {[
                  { name: 'Web Development', count: '8', color: 'blue' },
                  { name: 'Mobile App', count: '5', color: 'green' },
                  { name: 'UI/UX Design', count: '3', color: 'purple' },
                  { name: 'Marketing', count: '4', color: 'orange' },
                  { name: 'Research', count: '2', color: 'pink' }
                ].map((project) => (
                  <li key={project.name}>
                    <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-gray-600 hover:bg-white hover:text-gray-900 hover:shadow-md transition-all duration-200 group">
                      <div className={`w-3 h-3 rounded-full bg-${project.color}-500 flex-shrink-0`}></div>
                      <span className="text-sm font-medium flex-1 text-left">{project.name}</span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full group-hover:bg-gray-200">
                        {project.count}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tools & Settings */}
          <div className="mb-6">
            {!sidebarCollapsed && (
              <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center">
                <span className="w-1 h-4 bg-orange-500 rounded mr-2"></span>
                TOOLS
              </h2>
            )}
            <ul className="space-y-1">
              {[
                { name: 'Settings', icon: '⚙️' },
                { name: 'Help & Support', icon: '❓' },
                { name: 'Notifications', icon: '🔔', badge: '5' },
                { name: 'Integrations', icon: '🔗' }
              ].map((item) => (
                <li key={item.name}>
                  <button className={`w-full flex items-center space-x-3 px-3 py-2 rounded-xl text-gray-600 hover:bg-white hover:text-gray-900 hover:shadow-md transition-all duration-200 group ${
                    sidebarCollapsed ? 'justify-center' : ''
                  }`}>
                    <span className="text-lg flex-shrink-0">{item.icon}</span>
                    {!sidebarCollapsed && (
                      <>
                        <span className="text-sm font-medium flex-1 text-left">{item.name}</span>
                        {item.badge && (
                          <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* User Section */}
          <div className="mt-auto">
            <div className="border-t border-gray-200 pt-4">
              <button 
                onClick={handleLogout}
                className={`w-full flex items-center space-x-3 px-3 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200 group ${
                  sidebarCollapsed ? 'justify-center' : ''
                }`}
              >
                <span className="text-lg">🚪</span>
                {!sidebarCollapsed && (
                  <>
                    <span className="text-sm font-medium flex-1 text-left">Logout</span>
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                  </>
                )}
              </button>
            </div>
            
            {/* User Profile Quick View */}
            {!sidebarCollapsed && (
              <div className="mt-4 p-3 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border border-gray-200">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                    {user?.name?.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-900 truncate">{user?.name}</p>
                    <p className="text-xs text-gray-500 truncate">{user?.email}</p>
                  </div>
                </div>
                <div className="mt-2 flex space-x-2">
                  <button className="flex-1 text-xs bg-white text-gray-600 py-1 px-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                    Profile
                  </button>
                  <button className="flex-1 text-xs bg-white text-gray-600 py-1 px-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                    Settings
                  </button>
                </div>
              </div>
            )}
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${
        sidebarCollapsed ? 'ml-20' : 'ml-64'
      }`}>
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="p-2 hover:bg-white rounded-xl transition-colors duration-200 text-gray-600 hover:text-gray-900"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Project Dashboard</h1>
                <p className="text-gray-600 mt-1">Welcome back, {user?.name}! Here's what's happening today.</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
                <p className="text-xs text-gray-500">{user?.email}</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                {user?.name?.charAt(0)}
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">24</div>
                  <div className="text-sm text-gray-600">Total Projects</div>
                  <div className="text-xs text-green-600 mt-1 flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                    Increased from last month
                  </div>
                </div>
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <span className="text-blue-600 text-lg">📊</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">10</div>
                  <div className="text-sm text-gray-600">Ended Projects</div>
                  <div className="text-xs text-green-600 mt-1 flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>
                    Forwarded from last month
                  </div>
                </div>
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
                  <span className="text-green-600 text-lg">✅</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">12</div>
                  <div className="text-sm text-gray-600">Running Projects</div>
                  <div className="text-xs text-blue-600 mt-1 flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-1"></span>
                    Terminal for next month
                  </div>
                </div>
                <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
                  <span className="text-purple-600 text-lg">⚡</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-gray-900 mb-1">2</div>
                  <div className="text-sm text-gray-600">Pending Project</div>
                  <div className="text-xs text-orange-600 mt-1 flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-1"></span>
                    OTC Group
                  </div>
                </div>
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
                  <span className="text-orange-600 text-lg">⏳</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="xl:col-span-2 space-y-6">
              {/* Project Analytics Chart */}
              <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">Project Analytics</h2>
                  <div className="flex space-x-2">
                    <button className="px-3 py-1 text-xs bg-blue-50 text-blue-600 rounded-lg font-medium">Week</button>
                    <button className="px-3 py-1 text-xs text-gray-500 hover:bg-gray-50 rounded-lg font-medium">Month</button>
                    <button className="px-3 py-1 text-xs text-gray-500 hover:bg-gray-50 rounded-lg font-medium">Year</button>
                  </div>
                </div>
                <div className="flex items-end justify-between h-32 px-4">
                  {analyticsData.map((item, index) => (
                    <div key={item.day} className="flex flex-col items-center space-y-2">
                      <div className="relative">
                        <div 
                          className="w-8 bg-gradient-to-t from-blue-500 to-purple-600 rounded-t-lg transition-all duration-500 hover:scale-105 cursor-pointer"
                          style={{ height: `${item.value}%` }}
                        ></div>
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 hover:opacity-100 transition-opacity duration-200">
                          {item.value}%
                        </div>
                      </div>
                      <span className="text-xs text-gray-600 font-medium">{item.day}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Enhanced Team Collaboration */}
              <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Team Collaboration</h2>
                <div className="space-y-4 max-h-80 overflow-y-auto scrollbar-thin pr-2">
                  {teamCollaboration.map((item, index) => (
                    <div key={index} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-xl transition-all duration-200 group">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                        {item.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                          {item.task}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">{item.user} • {item.time}</p>
                      </div>
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-blue-600 hover:text-blue-700">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Enhanced Projects List */}
              <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-900">Active Projects</h2>
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-3 py-1 rounded-full">6 Projects</span>
                </div>
                <div className="space-y-4 max-h-96 overflow-y-auto scrollbar-thin pr-2">
                  {projects.map((project) => (
                    <div key={project.id} className="p-4 hover:bg-gray-50 rounded-xl border border-gray-200 transition-all duration-200 hover:shadow-sm group">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <span className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                            {project.name}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(project.status)}`}>
                            {project.status}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full border ${getPriorityColor(project.priority)}`}>
                            {project.priority}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                          <button className="text-gray-400 hover:text-blue-600 transition-colors">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button className="text-gray-400 hover:text-red-600 transition-colors">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex-1 mr-4">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                          <div className="flex justify-between text-xs text-gray-500 mt-1">
                            <span>Progress</span>
                            <span>{project.progress}%</span>
                          </div>
                        </div>
                        <div className="text-xs text-gray-500">
                          Team: {project.team}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Enhanced Reminders */}
              <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Reminders</h2>
                <div className="space-y-4 max-h-64 overflow-y-auto scrollbar-thin pr-2">
                  {reminders.map((reminder, index) => (
                    <div key={index} className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200 hover:shadow-sm transition-shadow duration-200">
                      <div className="flex items-start justify-between mb-2">
                        <p className="text-sm font-medium text-gray-900">{reminder.title}</p>
                        <span className="text-xs bg-white text-blue-600 px-2 py-1 rounded-full border border-blue-200">
                          {reminder.type}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">Time: {reminder.time}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1">
                          <span className="text-xs text-gray-500">Participants:</span>
                          <span className="text-xs font-medium text-gray-700">{reminder.participants}</span>
                        </div>
                        <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                          Join
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Enhanced Project Progress */}
              <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Project Progress</h2>
                <div className="text-center mb-4">
                  <div className="relative inline-block">
                    <svg className="w-32 h-32 transform -rotate-90">
                      <circle
                        cx="64"
                        cy="64"
                        r="60"
                        stroke="#e5e7eb"
                        strokeWidth="8"
                        fill="none"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="60"
                        stroke="url(#gradient)"
                        strokeWidth="8"
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray="377"
                        strokeDashoffset="377"
                        style={{ strokeDashoffset: 377 - (377 * 41) / 100 }}
                        className="transition-all duration-1000 ease-out"
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#3b82f6" />
                          <stop offset="100%" stopColor="#8b5cf6" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-2xl font-bold text-gray-900">41%</div>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Compact</span>
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '30%' }}></div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Program</span>
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Running</span>
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enhanced Time Tracker */}
              <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl shadow-lg p-6 text-white">
                <h2 className="text-xl font-semibold mb-4">Time Tracker</h2>
                <div className="text-center mb-4">
                  <div className="text-4xl font-bold mb-2 font-mono">
                    {formatTime(timeTracker.hours)}:{formatTime(timeTracker.minutes)}:{formatTime(timeTracker.seconds)}
                  </div>
                  <p className="text-blue-100 text-sm">Current session time</p>
                </div>
                <button
                  onClick={toggleTimer}
                  className={`w-full py-3 px-4 rounded-xl font-semibold transition-all duration-200 ${
                    isTimerRunning 
                      ? 'bg-red-500 hover:bg-red-600' 
                      : 'bg-green-500 hover:bg-green-600'
                  }`}
                >
                  {isTimerRunning ? 'Stop Timer' : 'Start Timer'}
                </button>
              </div>

              {/* Quick Actions */}
              <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-2 gap-3">
                  <button className="p-3 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-xl transition-colors duration-200 text-sm font-medium">
                    Add Project
                  </button>
                  <button className="p-3 bg-green-50 hover:bg-green-100 text-green-600 rounded-xl transition-colors duration-200 text-sm font-medium">
                    Import Data
                  </button>
                  <button className="p-3 bg-purple-50 hover:bg-purple-100 text-purple-600 rounded-xl transition-colors duration-200 text-sm font-medium">
                    Generate Report
                  </button>
                  <button className="p-3 bg-orange-50 hover:bg-orange-100 text-orange-600 rounded-xl transition-colors duration-200 text-sm font-medium">
                    Schedule Meeting
                  </button>
                </div>
              </div>

              {/* Tracke Manual */}
              <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Tracke Manual</h2>
                <a 
                  href="https://blog.msf.com" 
                  className="text-blue-600 hover:text-blue-800 text-sm break-all inline-flex items-center space-x-2 group"
                >
                  <span>https://blog.msf.com</span>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
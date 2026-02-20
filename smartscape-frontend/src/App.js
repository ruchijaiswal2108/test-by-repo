import React, { useState, useEffect } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import ProjectsList from './components/ProjectsList';
import ForecastPanel from './components/ForecastPanel';
import ProjectForm from './components/ProjectForm';
import Analytics from './components/Analytics';
import MapView from './components/MapView';
import Login from './components/Login';
import NotificationPanel from './components/NotificationPanel';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { NotificationProvider } from './context/NotificationContext';
import { getProjects, createProject, updateProject, deleteProject } from './services/api';
import { projects as initialProjects, generateForecast } from './data/mockData';
import { isAuthenticated as checkAuth, logout as authLogout, getUser, setAuthToken } from './services/auth';

function AppContent() {
  const { isDarkMode } = useTheme();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedProject, setSelectedProject] = useState(null);
  const [projects, setProjects] = useState([]);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
const [useLocalData, setUseLocalData] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  // Check for existing authentication on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = getUser();
    if (token && user) {
      setIsLoggedIn(true);
      setCurrentUser(user);
      setAuthToken(token);
    }
  }, []);

  // Fetch projects from MongoDB on mount
  useEffect(() => {
    if (isLoggedIn) {
      fetchProjects();
    }
  }, [isLoggedIn]);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const data = await getProjects();
      if (data && data.length > 0) {
        setProjects(data);
      } else {
        // If no data in DB, use initial projects as fallback
        setProjects(initialProjects);
      }
      setError(null);
    } catch (err) {
      console.error('Failed to fetch from MongoDB:', err);
      setError('Could not connect to database. Using local data.');
      setProjects(initialProjects);
      setUseLocalData(true);
    } finally {
      setLoading(false);
    }
  };

  // Calculate aggregate stats
  const aggregateStats = React.useMemo(() => {
    let totalTraffic = 0;
    let totalPopulation = 0;
    let totalJobs = 0;
    let totalSustainability = 0;

    projects.forEach(project => {
      const forecast = generateForecast(project);
      const final = forecast[forecast.length - 1];
      totalTraffic += final.traffic?.daily || 0;
      totalPopulation += (final.population?.residential || 0) + (final.population?.workforce || 0);
      totalJobs += final.economic?.jobs || 0;
      totalSustainability += final.sustainability?.overall || 0;
    });

    return {
      totalTraffic,
      totalPopulation,
      totalJobs,
      avgSustainability: projects.length > 0 ? Math.round(totalSustainability / projects.length) : 0
    };
  }, [projects]);

  const handleLogin = (user) => {
    setIsLoggedIn(true);
    setCurrentUser(user);
    fetchProjects();
  };

  const handleLogout = () => {
    authLogout();
    setIsLoggedIn(false);
    setCurrentUser(null);
    setProjects([]);
  };

  const handleSelectProject = (project) => {
    setSelectedProject(project);
  };

  const handleSaveProject = async (projectData) => {
    try {
      if (editingProject && !useLocalData) {
        // Update existing project in MongoDB
        const updated = await updateProject(editingProject._id || editingProject.id, projectData);
        setProjects(prev => prev.map(p => (p._id === updated._id || p.id === updated.id) ? updated : p));
      } else if (!useLocalData) {
        // Create new project in MongoDB
        const created = await createProject(projectData);
        setProjects(prev => [created, ...prev]);
      } else {
        // Fallback to local state for demo
        if (editingProject) {
          setProjects(prev => prev.map(p => p.id === projectData.id ? { ...projectData, id: p.id } : p));
        } else {
          setProjects(prev => [...prev, { ...projectData, id: Date.now() }]);
        }
      }
      setShowProjectForm(false);
      setEditingProject(null);
    } catch (err) {
      console.error('Error saving project:', err);
      // Fallback to local save
      if (editingProject) {
        setProjects(prev => prev.map(p => p.id === projectData.id ? { ...projectData, id: p.id } : p));
      } else {
        setProjects(prev => [...prev, { ...projectData, id: Date.now() }]);
      }
      setShowProjectForm(false);
      setEditingProject(null);
    }
  };

  const handleDeleteProject = async (projectId) => {
    try {
      const id = projectId._id || projectId.id;
      if (!useLocalData) {
        await deleteProject(id);
      }
      setProjects(prev => prev.filter(p => (p._id || p.id) !== id));
      if (selectedProject && (selectedProject._id || selectedProject.id) === id) {
        setSelectedProject(null);
      }
    } catch (err) {
      console.error('Error deleting project:', err);
      // Fallback to local delete
      setProjects(prev => prev.filter(p => (p._id || p.id) !== projectId.id));
    }
  };

  const handleNewProject = () => {
    setEditingProject(null);
    setShowProjectForm(true);
  };

  const handleEditProject = (project) => {
    setEditingProject(project);
    setShowProjectForm(true);
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto"></div>
            <p className="mt-4 text-gray-500">Loading projects...</p>
          </div>
        </div>
      );
    }

    if (showProjectForm) {
      return (
        <ProjectForm 
          project={editingProject}
          onSave={handleSaveProject}
          onCancel={() => {
            setShowProjectForm(false);
            setEditingProject(null);
          }}
          onDelete={editingProject ? () => handleDeleteProject(editingProject) : null}
        />
      );
    }

    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            onSelectProject={handleSelectProject}
            selectedProject={selectedProject}
            projects={projects}
            aggregateStats={aggregateStats}
            onNewProject={handleNewProject}
          />
        );
      case 'projects':
        return (
          <ProjectsList
            onSelectProject={handleSelectProject}
            selectedProject={selectedProject}
            projects={projects}
            onNewProject={handleNewProject}
            onEditProject={handleEditProject}
            onDeleteProject={handleDeleteProject}
          />
        );
      case 'forecast':
        return <ForecastPanel project={selectedProject} projects={projects} />;
      case 'analytics':
        return <Analytics projects={projects} />;
      case 'map':
        return (
          <MapView 
            onSelectProject={handleSelectProject}
            selectedProject={selectedProject}
            projects={projects}
          />
        );
      default:
        return <Dashboard onSelectProject={handleSelectProject} selectedProject={selectedProject} projects={projects} aggregateStats={aggregateStats} onNewProject={handleNewProject} />;
    }
  };

  // Show login page if not authenticated
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        currentUser={currentUser}
        onLogout={handleLogout}
        onNotificationsClick={() => setShowNotifications(true)}
      />
      
      <NotificationPanel 
        isOpen={showNotifications} 
        onClose={() => setShowNotifications(false)} 
      />

      {/* Connection Status Banner */}
      {useLocalData && (
        <div className={`border-b px-4 py-2 ${isDarkMode ? 'bg-yellow-900/30 border-yellow-800' : 'bg-yellow-50 border-yellow-200'}`}>
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <span className={`text-sm ${isDarkMode ? 'text-yellow-200' : 'text-yellow-800'}`}>
              ⚠️ Using local data (MongoDB not connected)
            </span>
            <button 
              onClick={fetchProjects}
              className={`text-sm underline ${isDarkMode ? 'text-yellow-400 hover:text-yellow-200' : 'text-yellow-600 hover:text-yellow-800'}`}
            >
              Retry Connection
            </button>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 py-6">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-gray-700 mt-8 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
                <span className="text-sm font-bold text-white">S</span>
              </div>
              <span className="text-slate-800 dark:text-white font-medium">Smartscape</span>
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {useLocalData ? 'Local Mode' : 'MongoDB Connected'} • AI-Powered Urban Development
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
              <span>🤖 AI Engine v1.0</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <AppContent />
      </NotificationProvider>
    </ThemeProvider>
  );
}

export default App;

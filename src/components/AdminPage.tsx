import React, { useState, useEffect } from 'react';
import { 
  Users, Settings, LogOut, Search, Plus, Filter, Download, 
  MoreHorizontal, Edit, Trash, ChevronDown, ChevronUp, AlertTriangle,
  Check, Clock, UserPlus, Shield, Eye, EyeOff, Lock, Unlock,
  BarChart, PieChart, Activity, MapPin
} from 'lucide-react';

// Types for our admin panel
interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
  status: 'active' | 'inactive' | 'pending';
  lastLogin: string;
  created: string;
  loginHistory: LoginEvent[];
}

interface LoginEvent {
  timestamp: string;
  ip: string;
  device: string;
  location: string;
}

// Mock data for demonstration
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@ArgoNova.io',
    role: 'admin',
    status: 'active',
    lastLogin: '2024-05-15T09:30:45',
    created: '2023-01-10T14:20:15',
    loginHistory: [
      { timestamp: '2024-05-15T09:30:45', ip: '192.168.1.1', device: 'Chrome / Windows', location: 'New York, USA' },
      { timestamp: '2024-05-14T16:45:22', ip: '192.168.1.1', device: 'Safari / MacOS', location: 'London, UK' },
      { timestamp: '2024-05-13T11:20:10', ip: '192.168.1.1', device: 'Firefox / Linux', location: 'Berlin, DE' }
    ]
  },
  {
    id: '2',
    name: 'Data Editor',
    email: 'editor@ArgoNova.io',
    role: 'editor',
    status: 'active',
    lastLogin: '2024-05-14T14:15:30',
    created: '2023-02-15T09:30:00',
    loginHistory: [
      { timestamp: '2024-05-14T14:15:30', ip: '192.168.1.2', device: 'Chrome / MacOS', location: 'Paris, FR' },
      { timestamp: '2024-05-12T10:05:15', ip: '192.168.1.2', device: 'Edge / Windows', location: 'Paris, FR' }
    ]
  },
  {
    id: '3',
    name: 'Data Viewer',
    email: 'viewer@ArgoNova.io',
    role: 'viewer',
    status: 'inactive',
    lastLogin: '2024-04-20T16:30:00',
    created: '2023-03-20T11:15:45',
    loginHistory: [
      { timestamp: '2024-04-20T16:30:00', ip: '192.168.1.3', device: 'Safari / iOS', location: 'Tokyo, JP' },
      { timestamp: '2024-04-15T14:20:30', ip: '192.168.1.3', device: 'Safari / iOS', location: 'Singapore, SG' }
    ]
  },
  {
    id: '4',
    name: 'New User',
    email: 'newuser@ArgoNova.io',
    role: 'viewer',
    status: 'pending',
    lastLogin: '',
    created: '2024-05-15T10:45:00',
    loginHistory: []
  }
];

// Helper function to format dates
const formatDate = (dateString: string): string => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
};

// Helper component for status badges
const StatusBadge = ({ status }: { status: string }) => {
  const statusConfig = {
    active: { bg: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400', label: 'Active' },
    inactive: { bg: 'bg-gray-100 text-gray-800 dark:bg-gray-700/30 dark:text-gray-400', label: 'Inactive' },
    pending: { bg: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400', label: 'Pending Approval' }
  };
  
  const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.inactive;
  
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg}`}>
      {config.label}
    </span>
  );
};

// Helper component for role badges
const RoleBadge = ({ role }: { role: string }) => {
  const roleConfig = {
    admin: { bg: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400', label: 'Admin' },
    editor: { bg: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400', label: 'Editor' },
    viewer: { bg: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400', label: 'Viewer' }
  };
  
  const config = roleConfig[role as keyof typeof roleConfig] || roleConfig.viewer;
  
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.bg}`}>
      {config.label}
    </span>
  );
};

// Helper component for user action dropdown
const UserActionsDropdown = ({ userId }: { userId: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const handleAction = (action: string) => {
    // In a real application, these actions would trigger API calls
    console.log(`Action ${action} performed on user ${userId}`);
    setIsOpen(false);
  };
  
  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="p-1 rounded-full text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-800"
      >
        <MoreHorizontal className="w-5 h-5" />
      </button>
      {isOpen && (
        <div className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 divide-y divide-gray-100 dark:bg-gray-800 dark:divide-gray-700">
          <div className="py-1">
            <button onClick={() => handleAction('edit')} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700 w-full text-left">
              <Edit className="w-4 h-4 mr-2" />
              Edit User
            </button>
            <button onClick={() => handleAction('reset-password')} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700 w-full text-left">
              <Lock className="w-4 h-4 mr-2" />
              Reset Password
            </button>
            <button onClick={() => handleAction('toggle-status')} className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-700 w-full text-left">
              <Shield className="w-4 h-4 mr-2" />
              Toggle Status
            </button>
          </div>
          <div className="py-1">
            <button onClick={() => handleAction('delete')} className="flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 w-full text-left">
              <Trash className="w-4 h-4 mr-2" />
              Delete User
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* Removed duplicate AdminPage function implementation */

// Helper component for login history modal
const LoginHistoryModal = ({ user, isOpen, onClose }: { user: User, isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true"></div>
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">​</span>
        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full dark:bg-gray-800">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4 dark:bg-gray-800">
            <div className="sm:flex sm:items-start">
              <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-gray-100">
                  Login History for {user.name}
                </h3>
                <div className="mt-2">
                  {user.loginHistory.length === 0 ? (
                    <p className="text-gray-500 dark:text-gray-400">No login history available</p>
                  ) : (
                    <div className="max-h-80 overflow-y-auto space-y-3">
                      {user.loginHistory.map((login, index) => (
                        <div key={index} className="p-3 border border-gray-200 rounded-lg dark:border-gray-700">
                          <div className="flex justify-between items-start mb-1">
                            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{formatDate(login.timestamp)}</span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">{login.ip}</span>
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
                            <p>{login.device}</p>
                            <p>{login.location}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse dark:bg-gray-700">
            <button
              type="button"
              className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main AdminPage component
// Analytics data for dashboard
const analyticsData = {
  totalUsers: 42,
  activeUsers: 36,
  totalFloats: 128,
  activeFloats: 112,
  dataUploads: {
    today: 8,
    thisWeek: 47,
    thisMonth: 186
  },
  systemStatus: {
    cpu: 24,
    memory: 38,
    storage: 62,
    uptime: "14d 6h 32m"
  },
  recentActivity: [
    { user: "Admin User", action: "Updated system settings", time: "10 minutes ago" },
    { user: "Data Editor", action: "Uploaded 3 new datasets", time: "2 hours ago" },
    { user: "New User", action: "Account created", time: "6 hours ago" },
    { user: "Data Viewer", action: "Downloaded report", time: "1 day ago" }
  ]
};

export default function AdminPage() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredUsers, setFilteredUsers] = useState<User[]>(mockUsers);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isLoginHistoryOpen, setIsLoginHistoryOpen] = useState(false);
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isUserDetailOpen, setIsUserDetailOpen] = useState<Record<string, boolean>>({});
  const [showAddUserForm, setShowAddUserForm] = useState(false);
  const [newUser, setNewUser] = useState<Partial<User>>({ name: '', email: '', role: 'viewer', status: 'pending' });
  const [activeTab, setActiveTab] = useState('dashboard'); // Default to dashboard tab
  
  // Filter users based on search term and filters
  useEffect(() => {
    let result = [...users];
    
    // Apply search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(user => 
        user.name.toLowerCase().includes(term) || 
        user.email.toLowerCase().includes(term)
      );
    }
    
    // Apply role filter
    if (roleFilter !== 'all') {
      result = result.filter(user => user.role === roleFilter);
    }
    
    // Apply status filter
    if (statusFilter !== 'all') {
      result = result.filter(user => user.status === statusFilter);
    }
    
    setFilteredUsers(result);
  }, [users, searchTerm, roleFilter, statusFilter]);
  
  // Toggle user detail expansion
  const toggleUserDetail = (userId: string) => {
    setIsUserDetailOpen(prev => ({
      ...prev,
      [userId]: !prev[userId]
    }));
  };
  
  // View login history
  const viewLoginHistory = (user: User) => {
    setSelectedUser(user);
    setIsLoginHistoryOpen(true);
  };
  
  // Add new user (mock implementation)
  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.name || !newUser.email) return;
    
    const user: User = {
      id: (users.length + 1).toString(),
      name: newUser.name || '',
      email: newUser.email || '',
      role: newUser.role as 'admin' | 'editor' | 'viewer',
      status: newUser.status as 'active' | 'inactive' | 'pending',
      lastLogin: '',
      created: new Date().toISOString(),
      loginHistory: []
    };
    
    setUsers([...users, user]);
    setNewUser({ name: '', email: '', role: 'viewer', status: 'pending' });
    setShowAddUserForm(false);
  };
  
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Admin Panel</h1>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
              Manage users, track login activities, and configure system settings
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button 
              onClick={() => setShowAddUserForm(!showAddUserForm)}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add User
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 dark:focus:ring-offset-gray-800">
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </button>
          </div>
        </div>
        
        {/* Navigation Tabs */}
        <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6">
          <button
            className={`px-4 py-2 font-medium ${activeTab === 'dashboard' ? 'text-blue-600 border-b-2 border-blue-500' : 'text-gray-600 dark:text-gray-400'}`}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button
            className={`px-4 py-2 font-medium ${activeTab === 'users' ? 'text-blue-600 border-b-2 border-blue-500' : 'text-gray-600 dark:text-gray-400'}`}
            onClick={() => setActiveTab('users')}
          >
            User Management
          </button>
          <button
            className={`px-4 py-2 font-medium ${activeTab === 'settings' ? 'text-blue-600 border-b-2 border-blue-500' : 'text-gray-600 dark:text-gray-400'}`}
            onClick={() => setActiveTab('settings')}
          >
            System Settings
          </button>
          <button
            className={`px-4 py-2 font-medium ${activeTab === 'logs' ? 'text-blue-600 border-b-2 border-blue-500' : 'text-gray-600 dark:text-gray-400'}`}
            onClick={() => setActiveTab('logs')}
          >
            Activity Logs
          </button>
        </div>
         
         {/* Dashboard Content */}
         {activeTab === 'dashboard' && (
           <div className="space-y-6">
             {/* Stats Cards */}
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
               <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                 <div className="flex items-center justify-between">
                   <div>
                     <p className="text-sm text-gray-500 dark:text-gray-400">Total Users</p>
                     <p className="text-2xl font-bold">{analyticsData.totalUsers}</p>
                   </div>
                   <Users className="h-10 w-10 text-blue-500 opacity-80" />
                 </div>
                 <p className="text-xs text-green-600 mt-2">{Math.round(analyticsData.activeUsers/analyticsData.totalUsers*100)}% active</p>
               </div>
               
               <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                 <div className="flex items-center justify-between">
                   <div>
                     <p className="text-sm text-gray-500 dark:text-gray-400">Total Floats</p>
                     <p className="text-2xl font-bold">{analyticsData.totalFloats}</p>
                   </div>
                   <MapPin className="h-10 w-10 text-green-500 opacity-80" />
                 </div>
                 <p className="text-xs text-green-600 mt-2">{Math.round(analyticsData.activeFloats/analyticsData.totalFloats*100)}% active</p>
               </div>
               
               <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                 <div className="flex items-center justify-between">
                   <div>
                     <p className="text-sm text-gray-500 dark:text-gray-400">Data Uploads</p>
                     <p className="text-2xl font-bold">{analyticsData.dataUploads.thisMonth}</p>
                   </div>
                   <Download className="h-10 w-10 text-purple-500 opacity-80" />
                 </div>
                 <p className="text-xs text-gray-500 mt-2">This month</p>
               </div>
               
               <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                 <div className="flex items-center justify-between">
                   <div>
                     <p className="text-sm text-gray-500 dark:text-gray-400">System Uptime</p>
                     <p className="text-2xl font-bold">{analyticsData.systemStatus.uptime}</p>
                   </div>
                   <Clock className="h-10 w-10 text-yellow-500 opacity-80" />
                 </div>
                 <p className="text-xs text-gray-500 mt-2">Since last restart</p>
               </div>
             </div>
             
             {/* System Status */}
             <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
               <h2 className="text-lg font-semibold mb-4">System Status</h2>
               <div className="space-y-4">
                 <div>
                   <div className="flex justify-between mb-1">
                     <span className="text-sm text-gray-500 dark:text-gray-400">CPU Usage</span>
                     <span className="text-sm font-medium">{analyticsData.systemStatus.cpu}%</span>
                   </div>
                   <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                     <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${analyticsData.systemStatus.cpu}%` }}></div>
                   </div>
                 </div>
                 
                 <div>
                   <div className="flex justify-between mb-1">
                     <span className="text-sm text-gray-500 dark:text-gray-400">Memory Usage</span>
                     <span className="text-sm font-medium">{analyticsData.systemStatus.memory}%</span>
                   </div>
                   <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                     <div className="bg-green-500 h-2 rounded-full" style={{ width: `${analyticsData.systemStatus.memory}%` }}></div>
                   </div>
                 </div>
                 
                 <div>
                   <div className="flex justify-between mb-1">
                     <span className="text-sm text-gray-500 dark:text-gray-400">Storage Usage</span>
                     <span className="text-sm font-medium">{analyticsData.systemStatus.storage}%</span>
                   </div>
                   <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                     <div className="bg-yellow-500 h-2 rounded-full" style={{ width: `${analyticsData.systemStatus.storage}%` }}></div>
                   </div>
                 </div>
               </div>
             </div>
             
             {/* Recent Activity */}
             <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
               <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
               <div className="space-y-3">
                 {analyticsData.recentActivity.map((activity, index) => (
                   <div key={index} className="flex items-start pb-3 border-b border-gray-100 dark:border-gray-700 last:border-0">
                     <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-full mr-3">
                       <Users className="h-4 w-4 text-blue-500 dark:text-blue-300" />
                     </div>
                     <div>
                       <p className="text-sm font-medium">{activity.user} <span className="font-normal text-gray-500 dark:text-gray-400">{activity.action}</span></p>
                       <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                     </div>
                   </div>
                 ))}
               </div>
             </div>
           </div>
         )}
         
         {/* User Management Content */}
         {activeTab === 'users' && (
           <div>
             {/* Existing user management content */}
           </div>
         )}
         
         {/* System Settings Content */}
         {activeTab === 'settings' && (
           <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
             <h2 className="text-xl font-semibold mb-6">System Settings</h2>
             
             <div className="space-y-6">
               <div>
                 <h3 className="text-lg font-medium mb-4">General Settings</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <div>
                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                       System Name
                     </label>
                     <input 
                       type="text" 
                       className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700"
                       defaultValue="ArgoNova Admin"
                     />
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                       Contact Email
                     </label>
                     <input 
                       type="email" 
                       className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700"
                       defaultValue="admin@ArgoNova.io"
                     />
                   </div>
                 </div>
               </div>
               
               <div>
                 <h3 className="text-lg font-medium mb-4">Security Settings</h3>
                 <div className="space-y-4">
                   <div className="flex items-center justify-between">
                     <div>
                       <p className="font-medium">Two-Factor Authentication</p>
                       <p className="text-sm text-gray-500 dark:text-gray-400">Require 2FA for all admin users</p>
                     </div>
                     <div className="relative inline-block w-12 h-6 rounded-full bg-gray-200 dark:bg-gray-700 cursor-pointer">
                       <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform"></div>
                     </div>
                   </div>
                   
                   <div className="flex items-center justify-between">
                     <div>
                       <p className="font-medium">Session Timeout</p>
                       <p className="text-sm text-gray-500 dark:text-gray-400">Automatically log out inactive users</p>
                     </div>
                     <select className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700">
                       <option>15 minutes</option>
                       <option>30 minutes</option>
                       <option selected>1 hour</option>
                       <option>4 hours</option>
                     </select>
                   </div>
                 </div>
               </div>
               
               <div className="flex justify-end space-x-3">
                 <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
                   Cancel
                 </button>
                 <button className="px-4 py-2 bg-blue-600 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-blue-700">
                   Save Changes
                 </button>
               </div>
             </div>
           </div>
         )}
         
         {/* Activity Logs Content */}
         {activeTab === 'logs' && (
           <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
             <h2 className="text-xl font-semibold mb-6">System Activity Logs</h2>
             
             <div className="overflow-x-auto">
               <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                 <thead>
                   <tr>
                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Timestamp</th>
                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">User</th>
                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Action</th>
                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">IP Address</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                   <tr>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">2024-05-16 09:45:22</td>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">Admin User</td>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">Updated system settings</td>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">192.168.1.1</td>
                   </tr>
                   <tr>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">2024-05-16 08:30:15</td>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">Data Editor</td>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">Uploaded new dataset</td>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">192.168.1.2</td>
                   </tr>
                   <tr>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">2024-05-15 16:22:45</td>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">New User</td>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">Account created</td>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">192.168.1.3</td>
                   </tr>
                   <tr>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">2024-05-15 14:10:33</td>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">Data Viewer</td>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">Downloaded report</td>
                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-300">192.168.1.4</td>
                   </tr>
                 </tbody>
               </table>
             </div>
           </div>
         )}
         
         {/* Add User Form (conditionally displayed) */}
         {showAddUserForm && (
          <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg mb-8 p-6">
            <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Add New User</h2>
            <form onSubmit={handleAddUser} className="space-y-4">
              <div className="grid grid-cols-1 gap-y-2 gap-x-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={newUser.name}
                    onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    placeholder="Enter full name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                    placeholder="Enter email address"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="role" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    User Role
                  </label>
                  <select
                    id="role"
                    name="role"
                    value={newUser.role}
                    onChange={(e) => setNewUser({...newUser, role: e.target.value as 'admin' | 'editor' | 'viewer'})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  >
                    <option value="admin">Admin</option>
                    <option value="editor">Editor</option>
                    <option value="viewer">Viewer</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Status
                  </label>
                  <select
                    id="status"
                    name="status"
                    value={newUser.status}
                    onChange={(e) => setNewUser({...newUser, status: e.target.value as 'active' | 'inactive' | 'pending'})}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="pending">Pending</option>
                  </select>
                </div>
              </div>
              <div className="pt-4 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddUserForm(false);
                    setNewUser({ name: '', email: '', role: 'viewer', status: 'pending' });
                  }}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:border-gray-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800"
                >
                  Save User
                </button>
              </div>
            </form>
          </div>
        )}
        
        {/* Filters and Search */}
        <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg mb-8">
          <div className="px-4 py-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                name="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
                placeholder="Search users by name or email"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="relative">
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:text-sm rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                >
                  <option value="all">All Roles</option>
                  <option value="admin">Admin</option>
                  <option value="editor">Editor</option>
                  <option value="viewer">Viewer</option>
                </select>
              </div>
              <div className="relative">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:text-sm rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        
        {/* User Table */}
        <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-900">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    User
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Role
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Last Login
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Created
                  </th>
                  <th scope="col" className="relative px-6 py-3">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <>
                      <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                              <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-medium">
                                {user.name.charAt(0)}
                              </div>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900 dark:text-white">
                                {user.name}
                              </div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">
                                {user.email}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <RoleBadge role={user.role} />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <StatusBadge status={user.status} />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          {formatDate(user.lastLogin)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                          {formatDate(user.created)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button 
                            onClick={() => toggleUserDetail(user.id)}
                            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 mr-3"
                          >
                            {isUserDetailOpen[user.id] ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                          </button>
                          <button 
                            onClick={() => viewLoginHistory(user)}
                            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mr-3"
                          >
                            <Clock className="w-5 h-5" />
                          </button>
                          <UserActionsDropdown userId={user.id} />
                        </td>
                      </tr>
                      
                      {/* Expandable user details */}
                      {isUserDetailOpen[user.id] && (
                        <tr className="bg-gray-50 dark:bg-gray-700/50">
                          <td colSpan={6} className="px-6 py-4">
                            <div className="space-y-4">
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
                                  <h4 className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                                    User ID
                                  </h4>
                                  <p className="text-sm text-gray-900 dark:text-white">{user.id}</p>
                                </div>
                                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
                                  <h4 className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                                    Email Verified
                                  </h4>
                                  <p className="text-sm text-gray-900 dark:text-white">
                                    {user.status !== 'pending' ? (
                                      <span className="flex items-center text-green-600 dark:text-green-400">
                                        <Check className="w-4 h-4 mr-1" />
                                        Yes
                                      </span>
                                    ) : (
                                      <span className="flex items-center text-yellow-600 dark:text-yellow-400">
                                        <AlertTriangle className="w-4 h-4 mr-1" />
                                        Pending
                                      </span>
                                    )}
                                  </p>
                                </div>
                                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
                                  <h4 className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                                    Login Attempts
                                  </h4>
                                  <p className="text-sm text-gray-900 dark:text-white">{user.loginHistory.length}</p>
                                </div>
                                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
                                  <h4 className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                                    Account Age
                                  </h4>
                                  <p className="text-sm text-gray-900 dark:text-white">
                                    {user.created ? (
                                      Math.floor((new Date().getTime() - new Date(user.created).getTime()) / (1000 * 60 * 60 * 24))
                                    ) : 0} days
                                  </p>
                                </div>
                              </div>
                              
                              {user.loginHistory.length > 0 && (
                                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm">
                                  <div className="flex justify-between items-center mb-3">
                                    <h4 className="text-sm font-medium text-gray-900 dark:text-white">Recent Login Activities</h4>
                                    <button 
                                      onClick={() => viewLoginHistory(user)}
                                      className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                                    >
                                      View All
                                    </button>
                                  </div>
                                  <div className="space-y-2 max-h-40 overflow-y-auto">
                                    {user.loginHistory.slice(0, 3).map((login, index) => (
                                      <div key={index} className="text-sm text-gray-500 dark:text-gray-400 flex justify-between items-center border-b border-gray-100 dark:border-gray-700 pb-2">
                                        <span>{formatDate(login.timestamp)}</span>
                                        <span>{login.location}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-10 text-center">
                      <div className="flex flex-col items-center justify-center">
                        <Users className="h-12 w-12 text-gray-400 mb-3" />
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-1">No users found</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md">
                          We couldn't find any users matching your search criteria. Try adjusting your filters or search term.
                        </p>
                        <button 
                          onClick={() => {
                            setSearchTerm('');
                            setRoleFilter('all');
                            setStatusFilter('all');
                          }}
                          className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800"
                        >
                          Reset Filters
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          {/* Table footer with pagination info */}
          {filteredUsers.length > 0 && (
            <div className="px-6 py-3 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 sm:px-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Showing <span className="font-medium">{filteredUsers.length}</span> of <span className="font-medium">{users.length}</span> users
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button
                    className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:border-gray-500"
                    disabled
                  >
                    Previous
                  </button>
                  <button
                    className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:border-gray-500"
                    disabled
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Login History Modal */}
      {selectedUser && (
        <LoginHistoryModal
          user={selectedUser}
          isOpen={isLoginHistoryOpen}
          onClose={() => setIsLoginHistoryOpen(false)}
        />
      )}
    </div>
  );
}
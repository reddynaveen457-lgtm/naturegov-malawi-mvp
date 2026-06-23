import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard, Trash2, Sprout, Palmtree, MapPin, BarChart3,
  LogOut, Menu, X, ChevronRight
} from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/waste', label: 'Waste Management', icon: Trash2 },
  { path: '/agriculture', label: 'Agriculture', icon: Sprout },
  { path: '/tourism', label: 'Tourism', icon: Palmtree },
  { path: '/land', label: 'Land Records', icon: MapPin },
  { path: '/environment', label: 'Environment', icon: BarChart3 },
];

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-emerald-800 text-white transform transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 flex flex-col`}>
        <div className="p-4 border-b border-emerald-700">
          <h1 className="text-lg font-bold">NatureGov Malawi</h1>
          <p className="text-emerald-300 text-xs mt-1">Digital Governance Platform</p>
        </div>

        <nav className="flex-1 py-4 overflow-y-auto">
          {navItems.map(({ path, label, icon: Icon }) => {
            const active = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg text-sm transition-colors ${active ? 'bg-emerald-700 text-white' : 'text-emerald-100 hover:bg-emerald-700/50'}`}
              >
                <Icon size={18} />
                {label}
                {active && <ChevronRight size={14} className="ml-auto" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-emerald-700">
          <div className="text-sm mb-2">
            <p className="font-medium">{user?.name}</p>
            <p className="text-emerald-300 text-xs">{user?.role === 'admin' ? 'Administrator' : 'User'}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-emerald-200 hover:text-white text-sm w-full"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-4 lg:hidden">
          <button onClick={() => setSidebarOpen(true)}>
            <Menu size={24} className="text-gray-600" />
          </button>
          <h1 className="text-lg font-semibold text-gray-800">NatureGov Malawi</h1>
        </header>

        <main className="flex-1 p-4 md:p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

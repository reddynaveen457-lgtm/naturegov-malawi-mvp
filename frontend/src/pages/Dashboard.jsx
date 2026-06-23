import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Sprout, Palmtree, MapPin, Users, TrendingUp } from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

const statCards = [
  { key: 'wasteReports', label: 'Waste Reports', icon: Trash2, color: 'bg-red-500', link: '/waste' },
  { key: 'landRecords', label: 'Land Records', icon: MapPin, color: 'bg-blue-500', link: '/land' },
  { key: 'tourismBookings', label: 'Tourism Bookings', icon: Palmtree, color: 'bg-amber-500', link: '/tourism' },
  { key: 'users', label: 'Registered Users', icon: Users, color: 'bg-purple-500', link: null },
];

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    api.get('/dashboard/stats')
      .then((res) => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="text-gray-500">Loading dashboard...</div></div>;
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Welcome, {user?.name}</h1>
        <p className="text-gray-500 text-sm mt-1">NatureGov Malawi - Digital Governance Overview</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map(({ key, label, icon: Icon, color, link }) => {
          const value = stats?.totals?.[key] ?? 0;
          const card = (
            <div key={key} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{label}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
                </div>
                <div className={`${color} p-3 rounded-lg`}>
                  <Icon size={24} className="text-white" />
                </div>
              </div>
            </div>
          );
          return link ? <Link to={link} key={key}>{card}</Link> : <div key={key}>{card}</div>;
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Trash2 size={18} className="text-red-500" />
            Waste Reports by Status
          </h3>
          <div className="space-y-3">
            {(stats?.wasteByStatus || []).map(({ _id, count }) => (
              <div key={_id} className="flex items-center justify-between">
                <span className="text-sm capitalize text-gray-600">{_id?.replace('_', ' ')}</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 bg-gray-100 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${_id === 'resolved' ? 'bg-green-500' : _id === 'in_progress' ? 'bg-yellow-500' : 'bg-red-500'}`}
                      style={{ width: `${Math.min((count / (stats?.totals?.wasteReports || 1)) * 100, 100)}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-800 w-6 text-right">{count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <TrendingUp size={18} className="text-emerald-500" />
            Recent Waste Reports
          </h3>
          <div className="space-y-3">
            {(stats?.recentWaste || []).map((report) => (
              <div key={report._id} className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50">
                <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${report.status === 'resolved' ? 'bg-green-500' : report.status === 'in_progress' ? 'bg-yellow-500' : 'bg-red-500'}`} />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{report.location}</p>
                  <p className="text-xs text-gray-500 truncate">{report.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Sprout size={18} className="text-green-500" />
            Quick Links
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <Link to="/waste" className="p-3 bg-red-50 rounded-lg text-center hover:bg-red-100 transition-colors">
              <Trash2 size={20} className="mx-auto text-red-500 mb-1" />
              <span className="text-xs font-medium text-red-700">Report Waste</span>
            </Link>
            <Link to="/agriculture" className="p-3 bg-green-50 rounded-lg text-center hover:bg-green-100 transition-colors">
              <Sprout size={20} className="mx-auto text-green-500 mb-1" />
              <span className="text-xs font-medium text-green-700">Crop Advice</span>
            </Link>
            <Link to="/tourism" className="p-3 bg-amber-50 rounded-lg text-center hover:bg-amber-100 transition-colors">
              <Palmtree size={20} className="mx-auto text-amber-500 mb-1" />
              <span className="text-xs font-medium text-amber-700">Book Tourism</span>
            </Link>
            <Link to="/land" className="p-3 bg-blue-50 rounded-lg text-center hover:bg-blue-100 transition-colors">
              <MapPin size={20} className="mx-auto text-blue-500 mb-1" />
              <span className="text-xs font-medium text-blue-700">Land Records</span>
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Palmtree size={18} className="text-amber-500" />
            Tourism Bookings by Status
          </h3>
          <div className="space-y-3">
            {(stats?.bookingsByStatus || []).map(({ _id, count }) => (
              <div key={_id} className="flex items-center justify-between">
                <span className="text-sm capitalize text-gray-600">{_id}</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 bg-gray-100 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${_id === 'confirmed' ? 'bg-green-500' : _id === 'cancelled' ? 'bg-red-500' : 'bg-yellow-500'}`}
                      style={{ width: `${Math.min((count / (stats?.totals?.tourismBookings || 1)) * 100, 100)}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-800 w-6 text-right">{count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

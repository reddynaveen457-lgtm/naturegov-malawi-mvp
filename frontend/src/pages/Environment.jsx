import { useState, useEffect } from 'react';
import { BarChart3, Trash2, MapPin, Palmtree, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import api from '../utils/api';

const COLORS = ['#ef4444', '#eab308', '#22c55e'];
const BOOKING_COLORS = ['#eab308', '#22c55e', '#ef4444'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function Environment() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard/stats')
      .then((res) => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="text-gray-500">Loading analytics...</div></div>;
  }

  const wasteStatusData = (stats?.wasteByStatus || []).map(({ _id, count }) => ({
    name: _id?.replace('_', ' ') || 'unknown',
    value: count,
  }));

  const bookingStatusData = (stats?.bookingsByStatus || []).map(({ _id, count }) => ({
    name: _id || 'unknown',
    value: count,
  }));

  const monthlyWasteData = (stats?.monthlyWaste || []).map(({ _id, count }) => ({
    month: MONTHS[_id - 1] || `M${_id}`,
    reports: count,
  }));

  const monthlyBookingData = (stats?.monthlyBookings || []).map(({ _id, count }) => ({
    month: MONTHS[_id - 1] || `M${_id}`,
    bookings: count,
  }));

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <BarChart3 className="text-emerald-500" /> Environmental Dashboard
        </h1>
        <p className="text-gray-500 text-sm mt-1">Analytics and insights across all modules</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center gap-3">
            <div className="bg-red-100 p-2 rounded-lg"><Trash2 size={20} className="text-red-500" /></div>
            <div>
              <p className="text-sm text-gray-500">Total Waste Reports</p>
              <p className="text-2xl font-bold text-gray-800">{stats?.totals?.wasteReports || 0}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-lg"><MapPin size={20} className="text-blue-500" /></div>
            <div>
              <p className="text-sm text-gray-500">Land Records</p>
              <p className="text-2xl font-bold text-gray-800">{stats?.totals?.landRecords || 0}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center gap-3">
            <div className="bg-amber-100 p-2 rounded-lg"><Palmtree size={20} className="text-amber-500" /></div>
            <div>
              <p className="text-sm text-gray-500">Tourism Bookings</p>
              <p className="text-2xl font-bold text-gray-800">{stats?.totals?.tourismBookings || 0}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-800 mb-4">Waste Reports by Status</h3>
          <div className="h-64">
            {wasteStatusData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={wasteStatusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, value }) => `${name}: ${value}`}>
                    {wasteStatusData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">No data</div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-800 mb-4">Tourism Bookings by Status</h3>
          <div className="h-64">
            {bookingStatusData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={bookingStatusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, value }) => `${name}: ${value}`}>
                    {bookingStatusData.map((_, i) => (
                      <Cell key={i} fill={BOOKING_COLORS[i % BOOKING_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">No data</div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <TrendingUp size={18} className="text-red-500" />
            Monthly Waste Reports
          </h3>
          <div className="h-64">
            {monthlyWasteData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyWasteData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="reports" fill="#ef4444" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">No data</div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <TrendingUp size={18} className="text-amber-500" />
            Monthly Tourism Bookings
          </h3>
          <div className="h-64">
            {monthlyBookingData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyBookingData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis allowDecimals={false} />
                  <Tooltip />
                  <Bar dataKey="bookings" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">No data</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

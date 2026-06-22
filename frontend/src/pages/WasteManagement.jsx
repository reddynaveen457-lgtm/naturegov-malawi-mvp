import { useState, useEffect } from 'react';
import { Trash2, Plus, MapPin, Clock } from 'lucide-react';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function WasteManagement() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ location: '', description: '' });
  const [image, setImage] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const { user } = useAuth();

  const fetchReports = () => {
    api.get('/waste')
      .then((res) => setReports(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchReports(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('location', form.location);
      formData.append('description', form.description);
      if (image) formData.append('image', image);
      await api.post('/waste', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      setForm({ location: '', description: '' });
      setImage(null);
      setShowForm(false);
      fetchReports();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to submit report');
    } finally {
      setSubmitting(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/waste/${id}/status`, { status });
      fetchReports();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const statusBadge = (status) => {
    const styles = {
      pending: 'bg-red-100 text-red-700',
      in_progress: 'bg-yellow-100 text-yellow-700',
      resolved: 'bg-green-100 text-green-700',
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${styles[status] || 'bg-gray-100 text-gray-700'}`}>
        {status?.replace('_', ' ')}
      </span>
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Trash2 className="text-red-500" /> Waste Management
          </h1>
          <p className="text-gray-500 text-sm mt-1">Report and track waste issues across Malawi</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-emerald-700 text-white px-4 py-2 rounded-lg hover:bg-emerald-800 transition-colors flex items-center gap-2 text-sm"
        >
          <Plus size={18} /> New Report
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <h3 className="font-semibold text-gray-800 mb-4">Submit Waste Report</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                placeholder="e.g. Area 25, Lilongwe"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                rows={3}
                placeholder="Describe the waste issue..."
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image (optional)</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
              />
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={submitting} className="bg-emerald-700 text-white px-6 py-2 rounded-lg hover:bg-emerald-800 text-sm disabled:opacity-50">
                {submitting ? 'Submitting...' : 'Submit Report'}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 text-sm">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading reports...</div>
      ) : reports.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100">
          <Trash2 size={48} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-500">No waste reports yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {reports.map((report) => (
            <div key={report._id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin size={16} className="text-gray-400 shrink-0" />
                    <span className="font-medium text-gray-800">{report.location}</span>
                    {statusBadge(report.status)}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{report.description}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {new Date(report.createdAt).toLocaleDateString()}
                    </span>
                    {report.user && <span>By: {report.user.name}</span>}
                  </div>
                </div>
                {report.imageUrl && (
                  <img src={report.imageUrl} alt="Waste" className="w-20 h-20 object-cover rounded-lg shrink-0" />
                )}
              </div>
              {user?.role === 'admin' && (
                <div className="mt-3 pt-3 border-t border-gray-100 flex gap-2">
                  {['pending', 'in_progress', 'resolved'].map((s) => (
                    <button
                      key={s}
                      onClick={() => updateStatus(report._id, s)}
                      className={`px-3 py-1 rounded text-xs capitalize ${report.status === s ? 'bg-emerald-700 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                      {s.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

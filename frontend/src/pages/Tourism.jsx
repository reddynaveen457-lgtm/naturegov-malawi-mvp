import { useState, useEffect } from 'react';
import { Palmtree, MapPin, Star, Calendar, Users, X } from 'lucide-react';
import api from '../utils/api';

export default function Tourism() {
  const [experiences, setExperiences] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState('all');
  const [selectedExp, setSelectedExp] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', guests: 1, notes: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [tab, setTab] = useState('explore');

  useEffect(() => {
    Promise.all([
      api.get('/tourism/experiences'),
      api.get('/tourism/bookings'),
    ])
      .then(([expRes, bookRes]) => {
        setExperiences(expRes.data);
        setBookings(bookRes.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleBook = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/tourism/bookings', { ...form, experienceId: selectedExp.id });
      const { data } = await api.get('/tourism/bookings');
      setBookings(data);
      setSelectedExp(null);
      setForm({ name: '', email: '', phone: '', date: '', guests: 1, notes: '' });
      setTab('bookings');
    } catch (err) {
      alert(err.response?.data?.message || 'Booking failed');
    } finally {
      setSubmitting(false);
    }
  };

  const filtered = filter === 'all' ? experiences : experiences.filter((e) => e.type === filter);

  if (loading) {
    return <div className="flex items-center justify-center h-64"><div className="text-gray-500">Loading...</div></div>;
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <Palmtree className="text-amber-500" /> Tourism & Experiences
        </h1>
        <p className="text-gray-500 text-sm mt-1">Discover Malawi's finest destinations and book experiences</p>
      </div>

      <div className="flex gap-2 mb-6">
        <button onClick={() => setTab('explore')} className={`px-4 py-2 rounded-lg text-sm font-medium ${tab === 'explore' ? 'bg-emerald-700 text-white' : 'bg-white border border-gray-200 text-gray-600'}`}>
          Explore
        </button>
        <button onClick={() => setTab('bookings')} className={`px-4 py-2 rounded-lg text-sm font-medium ${tab === 'bookings' ? 'bg-emerald-700 text-white' : 'bg-white border border-gray-200 text-gray-600'}`}>
          My Bookings ({bookings.length})
        </button>
      </div>

      {tab === 'explore' && (
        <>
          <div className="flex gap-2 mb-4">
            {['all', 'hotel', 'experience'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded text-xs font-medium capitalize ${filter === f ? 'bg-amber-100 text-amber-800' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {f === 'all' ? 'All' : f + 's'}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((exp) => (
              <div key={exp.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <img src={exp.image} alt={exp.name} className="w-full h-40 object-cover" />
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-800 text-sm">{exp.name}</h3>
                    <span className={`px-2 py-0.5 rounded text-xs ${exp.type === 'hotel' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                      {exp.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                    <MapPin size={12} /> {exp.location}
                    <Star size={12} className="text-yellow-500 ml-2" /> {exp.rating}
                  </div>
                  <p className="text-xs text-gray-600 mb-3 line-clamp-2">{exp.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-emerald-700">${exp.price}<span className="text-xs text-gray-500 font-normal">/night</span></span>
                    <button
                      onClick={() => setSelectedExp(exp)}
                      className="bg-emerald-700 text-white px-4 py-1.5 rounded-lg text-xs hover:bg-emerald-800"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === 'bookings' && (
        <div className="space-y-4">
          {bookings.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-100">
              <Calendar size={48} className="mx-auto text-gray-300 mb-3" />
              <p className="text-gray-500">No bookings yet</p>
            </div>
          ) : (
            bookings.map((booking) => (
              <div key={booking._id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-800">{booking.experienceName}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${booking.status === 'confirmed' ? 'bg-green-100 text-green-700' : booking.status === 'cancelled' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {booking.status}
                  </span>
                </div>
                <div className="flex gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(booking.date).toLocaleDateString()}</span>
                  <span className="flex items-center gap-1"><Users size={14} /> {booking.guests} guests</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {selectedExp && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-800">Book: {selectedExp.name}</h3>
                <button onClick={() => setSelectedExp(null)}><X size={20} className="text-gray-400" /></button>
              </div>
              <form onSubmit={handleBook} className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                    <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Guests</label>
                    <input type="number" min="1" value={form.guests} onChange={(e) => setForm({ ...form, guests: parseInt(e.target.value) })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none" required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                  <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none" rows={2} />
                </div>
                <button type="submit" disabled={submitting} className="w-full bg-emerald-700 text-white py-2.5 rounded-lg hover:bg-emerald-800 text-sm font-medium disabled:opacity-50">
                  {submitting ? 'Booking...' : `Book for $${selectedExp.price}/night`}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

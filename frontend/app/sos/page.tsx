'use client';

import { useState, useEffect } from 'react';
import { apiClient } from '@/lib/api';
import { AlertTriangle, Zap, MapPin, Users, CheckCircle, XCircle, Clock } from 'lucide-react';

const DISASTER_TYPES = [
  { value: 'flood', label: '🌊 Flood', color: 'bg-blue-100 border-blue-400 text-blue-700' },
  { value: 'earthquake', label: '🏚️ Earthquake', color: 'bg-orange-100 border-orange-400 text-orange-700' },
  { value: 'outbreak', label: '🦠 Disease Outbreak', color: 'bg-purple-100 border-purple-400 text-purple-700' },
  { value: 'fire', label: '🔥 Fire', color: 'bg-red-100 border-red-400 text-red-700' },
  { value: 'drought', label: '🌵 Drought', color: 'bg-yellow-100 border-yellow-400 text-yellow-700' },
  { value: 'other', label: '⚡ Other Emergency', color: 'bg-gray-100 border-gray-400 text-gray-700' },
];

const SEVERITY_LEVELS = [
  { value: 'medium', label: 'Medium', color: 'border-yellow-400 bg-yellow-50 text-yellow-700' },
  { value: 'high', label: 'High', color: 'border-orange-500 bg-orange-50 text-orange-700' },
  { value: 'critical', label: 'CRITICAL', color: 'border-red-600 bg-red-50 text-red-700' },
];

export default function SOSPage() {
  const [form, setForm] = useState({
    disaster_type: '',
    location: '',
    description: '',
    severity: 'high',
    reported_by: '',
    people_affected: 0,
  });
  const [activating, setActivating] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [activeEvents, setActiveEvents] = useState<any[]>([]);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [countdown, setCountdown] = useState(5);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    apiClient.getActiveSOS().then(r => setActiveEvents(r.data)).catch(() => {}).finally(() => setLoadingEvents(false));
  }, []);

  const handleActivate = async () => {
    if (!form.disaster_type || !form.location || !form.description) {
      alert('Please fill in all required fields');
      return;
    }
    setActivating(true);
    try {
      const res = await apiClient.activateSOS(form);
      setResult(res.data);
      setActiveEvents(prev => [res.data, ...prev]);
    } catch (err: any) {
      alert('Failed to activate SOS: ' + (err?.response?.data?.detail || err.message));
    } finally {
      setActivating(false);
      setConfirmed(false);
    }
  };

  const handleDeactivate = async (sosId: string) => {
    await apiClient.deactivateSOS(sosId);
    setActiveEvents(prev => prev.filter(e => e.sos_id !== sosId));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-red-700 to-red-500 text-white">
        <div className="max-w-5xl mx-auto px-4 py-12 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
              <AlertTriangle size={40} className="text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-2">🆘 SOS Disaster Mode</h1>
          <p className="text-red-100 text-lg max-w-2xl mx-auto">
            One-tap mass mobilization. Instantly notify all available volunteers with geo-targeted assignments.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Activation Form */}
        <div className="lg:col-span-2">
          {result ? (
            <div className="card border-2 border-green-400 text-center py-10">
              <div className="text-6xl mb-4">✅</div>
              <h2 className="text-2xl font-bold text-green-700 mb-2">SOS Activated!</h2>
              <p className="text-gray-600 mb-6">{result.message}</p>
              <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto mb-6">
                <div className="bg-green-50 rounded-xl p-4">
                  <p className="text-3xl font-bold text-green-600">{result.volunteers_notified}</p>
                  <p className="text-sm text-gray-600">Notified</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-4">
                  <p className="text-3xl font-bold text-blue-600">{result.total_volunteers}</p>
                  <p className="text-sm text-gray-600">Total Volunteers</p>
                </div>
              </div>
              <p className="text-xs text-gray-500 mb-4">SOS ID: {result.sos_id}</p>
              <button onClick={() => setResult(null)} className="btn-secondary">
                Report Another Emergency
              </button>
            </div>
          ) : (
            <div className="card border-2 border-red-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Zap className="text-red-600" size={24} />
                Activate Emergency Alert
              </h2>

              {/* Disaster Type */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Disaster Type *</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {DISASTER_TYPES.map(dt => (
                    <button
                      key={dt.value}
                      onClick={() => setForm(f => ({ ...f, disaster_type: dt.value }))}
                      className={`p-3 rounded-xl border-2 font-medium text-sm transition ${
                        form.disaster_type === dt.value
                          ? dt.color + ' border-2 scale-105 shadow-md'
                          : 'border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      {dt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Severity */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Severity Level *</label>
                <div className="flex gap-3">
                  {SEVERITY_LEVELS.map(s => (
                    <button
                      key={s.value}
                      onClick={() => setForm(f => ({ ...f, severity: s.value }))}
                      className={`flex-1 py-2 px-4 rounded-lg border-2 font-semibold text-sm transition ${
                        form.severity === s.value ? s.color + ' scale-105 shadow' : 'border-gray-200'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <MapPin size={14} className="inline mr-1" />Location *
                </label>
                <input
                  type="text"
                  placeholder="Area, District, City"
                  value={form.location}
                  onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              {/* Description */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description *</label>
                <textarea
                  rows={3}
                  placeholder="Describe the emergency situation in detail..."
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              {/* People Affected + Reported By */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Users size={14} className="inline mr-1" />People Affected
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.people_affected}
                    onChange={e => setForm(f => ({ ...f, people_affected: parseInt(e.target.value) || 0 }))}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Reported By</label>
                  <input
                    type="text"
                    placeholder="Your name / organization"
                    value={form.reported_by}
                    onChange={e => setForm(f => ({ ...f, reported_by: e.target.value }))}
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
              </div>

              {/* Confirm + Activate */}
              {!confirmed ? (
                <button
                  onClick={() => setConfirmed(true)}
                  disabled={!form.disaster_type || !form.location || !form.description}
                  className="w-full py-4 bg-red-600 hover:bg-red-700 disabled:bg-gray-300 text-white font-bold text-lg rounded-xl transition shadow-lg"
                >
                  🆘 Activate SOS Alert
                </button>
              ) : (
                <div className="bg-red-50 border-2 border-red-400 rounded-xl p-4 text-center">
                  <p className="font-bold text-red-700 mb-3">⚠️ This will notify ALL registered volunteers via email. Confirm?</p>
                  <div className="flex gap-3">
                    <button onClick={() => setConfirmed(false)} className="flex-1 py-3 border-2 border-gray-300 rounded-xl font-semibold hover:bg-gray-50">
                      Cancel
                    </button>
                    <button
                      onClick={handleActivate}
                      disabled={activating}
                      className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition"
                    >
                      {activating ? '📡 Sending alerts...' : '✅ CONFIRM & ACTIVATE'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Active Events Sidebar */}
        <div>
          <div className="card border-2 border-red-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Clock size={18} className="text-red-500" />
              Active SOS Events
            </h3>
            {loadingEvents ? (
              <p className="text-gray-500 text-sm">Loading...</p>
            ) : activeEvents.length === 0 ? (
              <div className="text-center py-6">
                <CheckCircle className="mx-auto text-green-500 mb-2" size={32} />
                <p className="text-green-700 font-medium">No active emergencies</p>
                <p className="text-gray-500 text-sm mt-1">All clear! ✓</p>
              </div>
            ) : (
              <div className="space-y-3">
                {activeEvents.map((event, i) => (
                  <div key={event.sos_id || i} className="bg-red-50 border border-red-200 rounded-xl p-4">
                    <div className="flex justify-between items-start mb-2">
                      <p className="font-bold text-red-700 text-sm">{event.disaster_type?.toUpperCase()}</p>
                      <span className="text-xs bg-red-600 text-white px-2 py-0.5 rounded-full">{event.severity}</span>
                    </div>
                    <p className="text-sm text-gray-700 flex items-center gap-1 mb-1">
                      <MapPin size={12} /> {event.location}
                    </p>
                    <p className="text-xs text-gray-500 mb-3 line-clamp-2">{event.description}</p>
                    <button
                      onClick={() => handleDeactivate(event.sos_id)}
                      className="w-full py-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-semibold rounded-lg transition"
                    >
                      ✓ Mark Resolved
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Info Card */}
          <div className="mt-4 card bg-blue-50 border-2 border-blue-100">
            <h4 className="font-bold text-blue-800 mb-2">📡 How SOS Works</h4>
            <ul className="text-sm text-blue-700 space-y-2">
              <li>1. Fill out the emergency form</li>
              <li>2. System creates urgency-100 alert</li>
              <li>3. All volunteers receive email notification</li>
              <li>4. Volunteers self-assign to tasks</li>
              <li>5. Track resolution on dashboard</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

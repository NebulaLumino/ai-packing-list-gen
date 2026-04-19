'use client';
import { useState } from 'react';

const ACCENT = { h: 220, s: 60, l: 55 };

export default function PackingListGen() {
  const [destination, setDestination] = useState('');
  const [weather, setWeather] = useState('');
  const [activities, setActivities] = useState('');
  const [tripLength, setTripLength] = useState('');
  const [luggage, setLuggage] = useState('carry-on');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const accent = `hsl(${ACCENT.h}, ${ACCENT.s}%, ${ACCENT.l}%)`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ destination, weather, activities, tripLength, luggage }),
      });
      const data = await res.json();
      setResult(data.result || data.error || 'An error occurred.');
    } catch {
      setResult('Failed to generate. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <header className="p-6 border-b border-white/10">
        <h1 className="text-2xl font-bold" style={{ color: accent }}>🎒 AI Packing List Generator</h1>
        <p className="text-gray-400 text-sm mt-1">Smart organized packing list for your trip</p>
      </header>
      <main className="flex-1 flex flex-col lg:flex-row gap-6 p-6 max-w-6xl mx-auto w-full">
        <form onSubmit={handleSubmit} className="lg:w-1/3 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Destination</label>
            <input value={destination} onChange={e => setDestination(e.target.value)} required placeholder="e.g. Iceland, Barcelona" className="w-full bg-gray-800/50 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-white/30" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Weather / Season</label>
            <input value={weather} onChange={e => setWeather(e.target.value)} required placeholder="e.g. Cold, rainy, 5°C" className="w-full bg-gray-800/50 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-white/30" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Activities</label>
            <input value={activities} onChange={e => setActivities(e.target.value)} required placeholder="e.g. Hiking, fine dining, museums" className="w-full bg-gray-800/50 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-white/30" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Trip Length (days)</label>
            <input value={tripLength} onChange={e => setTripLength(e.target.value)} required placeholder="e.g. 10" className="w-full bg-gray-800/50 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-white/30" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Luggage Type</label>
            <select value={luggage} onChange={e => setLuggage(e.target.value)} className="w-full bg-gray-800/50 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-white/30">
              <option value="carry-on">🧑 Carry-on only</option>
              <option value="checked">🧳 Checked bag</option>
              <option value="backpack">🎒 Backpack</option>
            </select>
          </div>
          <button type="submit" disabled={loading} style={{ backgroundColor: accent }} className="w-full py-3 rounded-lg font-semibold text-white hover:opacity-90 transition disabled:opacity-50">
            {loading ? 'Packing...' : 'Generate Packing List'}
          </button>
        </form>
        <div className="lg:w-2/3">
          {loading && (
            <div className="flex items-center justify-center h-64">
              <div className="w-8 h-8 border-2 border-white/20 border-t-current rounded-full animate-spin" style={{ color: accent }} />
            </div>
          )}
          {!loading && result && (
            <div className="bg-gray-800/30 border border-white/10 rounded-xl p-6 prose prose-invert prose-sm max-w-none overflow-auto whitespace-pre-wrap" style={{ color: '#e5e7eb' }}>
              {result}
            </div>
          )}
          {!loading && !result && (
            <div className="flex flex-col items-center justify-center h-64 text-gray-500 border border-dashed border-white/10 rounded-xl">
              <span className="text-4xl mb-2">🎒</span>
              <p>Your packing list will appear here</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

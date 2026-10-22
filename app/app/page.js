'use client';

import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Search, TrendingUp, Share2 } from 'lucide-react';

const mockData = [
  { name: 'ChatGPT', sov: 42 },
  { name: 'Perplexity', sov: 28 },
  { name: 'Google Gemini', sov: 18 },
  { name: 'Claude', sov: 12 },
];

export default function Dashboard() {
  const [keyword, setKeyword] = useState('');

  return (
    <div style={{ padding: '32px', fontFamily: 'sans-serif', backgroundColor: '#0f172a', minHeight: '100vh', color: '#f8fafc' }}>
      <header style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold' }}>PromptSight AEO Dashboard</h1>
        <p style={{ color: '#94a3b8' }}>AI Answer Engine Optimization & Share of Voice Tracker</p>
      </header>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
        <input
          type="text"
          placeholder="Enter prompt or target brand keyword..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{ flex: 1, padding: '12px 16px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#1e293b', color: '#fff' }}
        />
        <button style={{ padding: '12px 24px', borderRadius: '8px', backgroundColor: '#2563eb', color: '#fff', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>
          Analyze SOV
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '32px' }}>
        <div style={{ padding: '20px', borderRadius: '12px', backgroundColor: '#1e293b', border: '1px solid #334155' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#38bdf8' }}>
            <TrendingUp size={20} />
            <span style={{ fontWeight: '600' }}>Overall Share of Voice</span>
          </div>
          <h2 style={{ fontSize: '32px', marginTop: '12px' }}>34.2%</h2>
        </div>

        <div style={{ padding: '20px', borderRadius: '12px', backgroundColor: '#1e293b', border: '1px solid #334155' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#4ade80' }}>
            <Share2 size={20} />
            <span style={{ fontWeight: '600' }}>Top Citation Source</span>
          </div>
          <h2 style={{ fontSize: '32px', marginTop: '12px' }}>ChatGPT</h2>
        </div>
      </div>

      <div style={{ padding: '24px', borderRadius: '12px', backgroundColor: '#1e293b', border: '1px solid #334155' }}>
        <h3 style={{ marginBottom: '20px', fontSize: '18px' }}>Share of Voice Across AI Models</h3>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockData}>
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
              <Bar dataKey="sov" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}'use client';

import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Search, TrendingUp, Share2 } from 'lucide-react';

const mockData = [
  { name: 'ChatGPT', sov: 42 },
  { name: 'Perplexity', sov: 28 },
  { name: 'Google Gemini', sov: 18 },
  { name: 'Claude', sov: 12 },
];

export default function Dashboard() {
  const [keyword, setKeyword] = useState('');

  return (
    <div style={{ padding: '32px', fontFamily: 'sans-serif', backgroundColor: '#0f172a', minHeight: '100vh', color: '#f8fafc' }}>
      <header style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold' }}>PromptSight AEO Dashboard</h1>
        <p style={{ color: '#94a3b8' }}>AI Answer Engine Optimization & Share of Voice Tracker</p>
      </header>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
        <input
          type="text"
          placeholder="Enter prompt or target brand keyword..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          style={{ flex: 1, padding: '12px 16px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#1e293b', color: '#fff' }}
        />
        <button style={{ padding: '12px 24px', borderRadius: '8px', backgroundColor: '#2563eb', color: '#fff', fontWeight: 'bold', border: 'none', cursor: 'pointer' }}>
          Analyze SOV
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '32px' }}>
        <div style={{ padding: '20px', borderRadius: '12px', backgroundColor: '#1e293b', border: '1px solid #334155' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#38bdf8' }}>
            <TrendingUp size={20} />
            <span style={{ fontWeight: '600' }}>Overall Share of Voice</span>
          </div>
          <h2 style={{ fontSize: '32px', marginTop: '12px' }}>34.2%</h2>
        </div>

        <div style={{ padding: '20px', borderRadius: '12px', backgroundColor: '#1e293b', border: '1px solid #334155' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#4ade80' }}>
            <Share2 size={20} />
            <span style={{ fontWeight: '600' }}>Top Citation Source</span>
          </div>
          <h2 style={{ fontSize: '32px', marginTop: '12px' }}>ChatGPT</h2>
        </div>
      </div>

      <div style={{ padding: '24px', borderRadius: '12px', backgroundColor: '#1e293b', border: '1px solid #334155' }}>
        <h3 style={{ marginBottom: '20px', fontSize: '18px' }}>Share of Voice Across AI Models</h3>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockData}>
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
              <Bar dataKey="sov" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

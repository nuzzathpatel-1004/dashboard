import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar } from 'recharts';
import { FiClock, FiUsers, FiCheckCircle, FiXCircle } from 'react-icons/fi';

const Dashboard = () => {
  // Data for charts
  const weeklyData = [
    { name: 'Mon', hours: 7.5 },
    { name: 'Tue', hours: 8.0 },
    { name: 'Wed', hours: 6.2 },
    { name: 'Thu', hours: 8.0 },
    { name: 'Fri', hours: 7.8 },
    { name: 'Sat', hours: 0 },
  ];

  const timeData = [{ name: 'Time', value: 3.45, fill: '#3b82f6' }];

  const stats = [
    { label: 'Today', value: '3.45 / 8 hrs', percent: 43, color: '#10b981' },
    { label: 'This Week', value: '35 / 40 hrs', percent: 87, color: '#3b82f6' },
    { label: 'This Month', value: '90 / 160 hrs', percent: 56, color: '#f59e0b' },
    { label: 'Overtime', value: '6 hrs', percent: 100, color: '#ef4444' },
  ];

  const recentActivity = [
    { time: '09:00 AM', action: 'Punch In' },
    { time: '01:00 PM', action: 'Break Start' },
    { time: '01:45 PM', action: 'Break End' },
    { time: '06:00 PM', action: 'Punch Out' },
  ];

  return (
    <div className="main-content">
      <h1 style={{ fontSize: '28px', marginBottom: '24px' }}>Dashboard</h1>
      
      {/* Top 3 Cards Row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px', marginBottom: '24px' }}>
        
        {/* 1. Timesheet Card */}
        <div className="card">
          <h3 style={{ marginBottom: '16px' }}>Timesheet</h3>
          <p style={{ color: '#64748b', fontSize: '12px', marginBottom: '16px' }}>9 Mar 2026</p>
          <div style={{ height: '150px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart innerRadius="70%" outerRadius="100%" data={timeData} startAngle={90} endAngle={-270}>
                <RadialBar dataKey="value" cornerRadius={10} background />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
          <p style={{ textAlign: 'center', fontSize: '24px', fontWeight: 700, marginTop: '-90px' }}>3.45 hrs</p>
          <button className="btn-primary" style={{ width: '100%', marginTop: '60px' }}>Punch Out</button>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px', fontSize: '12px' }}>
            <span>BREAK <b>1.21 hrs</b></span>
            <span>Overtime <b>0 hrs</b></span>
          </div>
        </div>

        {/* 2. Statistics Card */}
        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>Statistics</h3>
          {stats.map((stat, i) => (
            <div key={i} style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginBottom: '6px' }}>
                <span>{stat.label}</span>
                <span style={{ fontWeight: 600 }}>{stat.value}</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: '#e2e8f0', borderRadius: '4px' }}>
                <div style={{ width: `${stat.percent}%`, height: '8px', background: stat.color, borderRadius: '4px' }}></div>
              </div>
            </div>
          ))}
        </div>

        {/* 3. Today Activity Card */}
        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>Today Activity</h3>
          {recentActivity.map((act, i) => (
            <div key={i} style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
              <div style={{ width: '10px', height: '10px', background: '#3b82f6', borderRadius: '50%', marginTop: '4px' }}></div>
              <div>
                <p style={{ fontWeight: 600, fontSize: '14px', margin: 0 }}>{act.action}</p>
                <small style={{ color: '#64748b' }}>{act.time}</small>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Row - Chart */}
      <div className="card">
        <h3 style={{ marginBottom: '20px' }}>Daily Records</h3>
        <div style={{ height: '250px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="hours" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
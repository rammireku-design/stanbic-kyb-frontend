import React from 'react';
import { Users, FileCheck, AlertOctagon, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const DashboardView = () => {
  const stats = [
    { label: 'Total Verifications', value: '1,248', change: '+12%', positive: true, icon: Users },
    { label: 'Cleared Entities', value: '1,092', change: '+8%', positive: true, icon: FileCheck },
    { label: 'High Risk Flagged', value: '156', change: '-3%', positive: false, icon: AlertOctagon },
    { label: 'Avg Processing Time', value: '1.2s', change: '-15%', positive: true, icon: TrendingUp },
  ];

  const recentActivity = [
    { id: 'REQ-892', company: 'Global Tech Solutions Ltd', status: 'Cleared', date: '2 mins ago', risk: 'Low' },
    { id: 'REQ-891', company: 'Acme Holdings Inc', status: 'Flagged', date: '15 mins ago', risk: 'High' },
    { id: 'REQ-890', company: 'Nexus Logistics Ltd', status: 'Cleared', date: '1 hour ago', risk: 'Low' },
    { id: 'REQ-889', company: 'Stark Industries', status: 'Manual Review', date: '2 hours ago', risk: 'Medium' },
    { id: 'REQ-888', company: 'Wayne Enterprises', status: 'Cleared', date: '3 hours ago', risk: 'Low' },
  ];

  return (
    <div style={{ padding: '2rem 3rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: '700', color: 'var(--accent-primary)', marginBottom: '8px' }}>Executive Overview</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Real-time metrics for corporate verification and risk assessment.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '2rem' }}>
        {stats.map((stat, i) => (
          <div key={i} style={{ padding: '20px', backgroundColor: 'var(--bg-panel)', borderRadius: '12px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div style={{ padding: '10px', backgroundColor: 'var(--bg-base)', borderRadius: '8px' }}>
                <stat.icon size={20} color="var(--accent-primary)" />
              </div>
              <span style={{ display: 'flex', alignItems: 'center', fontSize: '0.85rem', fontWeight: '600', color: stat.positive ? '#10B981' : '#EF4444' }}>
                {stat.positive ? <ArrowUpRight size={14} style={{ marginRight: '4px' }} /> : <ArrowDownRight size={14} style={{ marginRight: '4px' }} />}
                {stat.change}
              </span>
            </div>
            <h3 style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px' }}>{stat.value}</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{stat.label}</p>
          </div>
        ))}
      </div>

      <div style={{ backgroundColor: 'var(--bg-panel)', borderRadius: '12px', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
        <div style={{ padding: '20px', borderBottom: '1px solid var(--border-color)' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-primary)' }}>Recent Verification Requests</h3>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--bg-base)', color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase' }}>
              <th style={{ padding: '12px 20px', fontWeight: '600' }}>Request ID</th>
              <th style={{ padding: '12px 20px', fontWeight: '600' }}>Company Name</th>
              <th style={{ padding: '12px 20px', fontWeight: '600' }}>Status</th>
              <th style={{ padding: '12px 20px', fontWeight: '600' }}>Risk Level</th>
              <th style={{ padding: '12px 20px', fontWeight: '600' }}>Time</th>
            </tr>
          </thead>
          <tbody>
            {recentActivity.map((row, i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '16px 20px', fontSize: '0.9rem', fontWeight: '500', color: 'var(--text-secondary)' }}>{row.id}</td>
                <td style={{ padding: '16px 20px', fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)' }}>{row.company}</td>
                <td style={{ padding: '16px 20px' }}>
                  <span style={{ 
                    padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: '600',
                    backgroundColor: row.status === 'Cleared' ? '#D1FAE5' : row.status === 'Flagged' ? '#FEE2E2' : '#FEF3C7',
                    color: row.status === 'Cleared' ? '#065F46' : row.status === 'Flagged' ? '#991B1B' : '#92400E'
                  }}>
                    {row.status}
                  </span>
                </td>
                <td style={{ padding: '16px 20px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{row.risk}</td>
                <td style={{ padding: '16px 20px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>{row.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DashboardView;

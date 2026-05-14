import React, { useState } from 'react';
import { BarChart3, TrendingUp, Zap, Download } from 'lucide-react';
import '../styles/Dashboard.css';

interface UsageStats {
  totalCharacters: number;
  characterLimit: number;
  synthesisCount: number;
  averageLength: number;
}

const Dashboard: React.FC = () => {
  const [stats] = useState<UsageStats>({
    totalCharacters: 45230,
    characterLimit: 100000,
    synthesisCount: 234,
    averageLength: 193,
  });

  const recentSynthesis = [
    {
      id: 1,
      text: 'Welcome to our text-to-speech platform',
      voice: 'Nova',
      date: '2 hours ago',
      duration: '12s',
    },
    {
      id: 2,
      text: 'Artificial intelligence is transforming the world',
      voice: 'Echo',
      date: '5 hours ago',
      duration: '18s',
    },
    {
      id: 3,
      text: 'Create amazing content with SpeechAI',
      voice: 'Shimmer',
      date: '1 day ago',
      duration: '9s',
    },
  ];

  const usageByDay = [
    { day: 'Mon', characters: 8500 },
    { day: 'Tue', characters: 12000 },
    { day: 'Wed', characters: 9500 },
    { day: 'Thu', characters: 15000 },
    { day: 'Fri', characters: 10200 },
    { day: 'Sat', characters: 3500 },
    { day: 'Sun', characters: 4530 },
  ];

  const maxChars = Math.max(...usageByDay.map(d => d.characters));

  return (
    <div className="dashboard">
      {/* Header */}
      <section className="dashboard-header">
        <div className="header-content">
          <h1>Dashboard</h1>
          <p>Monitor your usage and synthesis activity</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="dashboard-content">
        <div className="dashboard-container">
          {/* Stats Grid */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-header">
                <h3>Monthly Usage</h3>
                <Zap size={20} className="icon" />
              </div>
              <div className="stat-value">
                {(stats.totalCharacters / 1000).toFixed(1)}K
                <span className="stat-unit">/ {(stats.characterLimit / 1000).toFixed(0)}K</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ width: `${(stats.totalCharacters / stats.characterLimit) * 100}%` }}
                />
              </div>
              <p className="stat-label">Characters available</p>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <h3>Total Syntheses</h3>
                <BarChart3 size={20} className="icon" />
              </div>
              <div className="stat-value">{stats.synthesisCount}</div>
              <div className="stat-meta">
                <span>Avg. {stats.averageLength} chars</span>
              </div>
              <p className="stat-label">This month</p>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <h3>Remaining</h3>
                <TrendingUp size={20} className="icon" />
              </div>
              <div className="stat-value">
                {((stats.characterLimit - stats.totalCharacters) / 1000).toFixed(1)}K
              </div>
              <div className="stat-meta">
                <span>{((stats.characterLimit - stats.totalCharacters) / stats.characterLimit * 100).toFixed(0)}% available</span>
              </div>
              <p className="stat-label">Characters left</p>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <h3>Your Plan</h3>
                <Download size={20} className="icon" />
              </div>
              <div className="stat-value pro-badge">Pro</div>
              <div className="stat-meta">
                <span>Renews on Jan 15</span>
              </div>
              <p className="stat-label">Active subscription</p>
            </div>
          </div>

          {/* Charts Section */}
          <div className="charts-grid">
            {/* Usage Chart */}
            <div className="chart-card">
              <div className="chart-header">
                <h3>Weekly Usage</h3>
              </div>
              <div className="chart-container">
                <div className="bar-chart">
                  {usageByDay.map((data, index) => (
                    <div key={index} className="bar-wrapper">
                      <div className="bar-label">{data.day}</div>
                      <div className="bar" style={{ height: `${(data.characters / maxChars) * 100}%` }}>
                        <span className="bar-value">{(data.characters / 1000).toFixed(1)}K</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Voice Usage */}
            <div className="chart-card">
              <div className="chart-header">
                <h3>Most Used Voices</h3>
              </div>
              <div className="voice-stats">
                <div className="voice-stat-item">
                  <div className="voice-info">
                    <span className="voice-name">Nova</span>
                    <span className="voice-count">85 uses</span>
                  </div>
                  <div className="voice-bar">
                    <div className="voice-fill" style={{ width: '100%' }} />
                  </div>
                </div>

                <div className="voice-stat-item">
                  <div className="voice-info">
                    <span className="voice-name">Echo</span>
                    <span className="voice-count">62 uses</span>
                  </div>
                  <div className="voice-bar">
                    <div className="voice-fill" style={{ width: '73%' }} />
                  </div>
                </div>

                <div className="voice-stat-item">
                  <div className="voice-info">
                    <span className="voice-name">Shimmer</span>
                    <span className="voice-count">47 uses</span>
                  </div>
                  <div className="voice-bar">
                    <div className="voice-fill" style={{ width: '55%' }} />
                  </div>
                </div>

                <div className="voice-stat-item">
                  <div className="voice-info">
                    <span className="voice-name">Onyx</span>
                    <span className="voice-count">40 uses</span>
                  </div>
                  <div className="voice-bar">
                    <div className="voice-fill" style={{ width: '47%' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="recent-activity">
            <div className="activity-header">
              <h3>Recent Syntheses</h3>
              <button className="view-all">View All</button>
            </div>

            <div className="activity-list">
              {recentSynthesis.map((item) => (
                <div key={item.id} className="activity-item">
                  <div className="activity-content">
                    <p className="activity-text">{item.text}</p>
                    <div className="activity-meta">
                      <span className="voice-badge">{item.voice}</span>
                      <span className="duration">{item.duration}</span>
                      <span className="date">{item.date}</span>
                    </div>
                  </div>
                  <button className="replay-btn">
                    <Download size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Account Section */}
          <div className="account-section">
            <h3>Account Settings</h3>
            <div className="settings-grid">
              <div className="setting-item">
                <div className="setting-info">
                  <h4>API Key</h4>
                  <p>Use this key to integrate with external applications</p>
                </div>
                <button className="secondary-btn">Generate New</button>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h4>Email Notifications</h4>
                  <p>Receive updates about your account and usage</p>
                </div>
                <button className="secondary-btn">Manage</button>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h4>Billing</h4>
                  <p>View and manage your subscription</p>
                </div>
                <button className="secondary-btn">Update</button>
              </div>

              <div className="setting-item">
                <div className="setting-info">
                  <h4>Download Data</h4>
                  <p>Export your usage history and data</p>
                </div>
                <button className="secondary-btn">Download</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;

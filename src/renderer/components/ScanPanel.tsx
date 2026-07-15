import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [target, setTarget] = useState('https://example.com');
  const [profile, setProfile] = useState('fast_scan');
  const [plugins, setPlugins] = useState<string[]>([]);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [proxy, setProxy] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        target,
        profile: profile !== 'fast_scan' ? profile : undefined,
        plugins: plugins.length > 0 ? plugins : undefined,
        auth: username && password ? { username, password } : undefined,
        proxy: proxy || undefined
      });
    }
  };

  const togglePlugin = (plugin: string) => {
    setPlugins(prev => 
      prev.includes(plugin) 
        ? prev.filter(p => p !== plugin)
        : [...prev, plugin]
    );
  };

  return (
    <div className="scan-panel glass-panel">
      <h2 className="panel-title">w3af Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target URL</label>
          <input type="text" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="https://example.com" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Profile</label>
          <select value={profile} onChange={(e) => setProfile(e.target.value)} className="glass-input neon-input" disabled={isScanning}>
            <option value="fast_scan">Fast Scan</option>
            <option value="full_audit">Full Audit</option>
            <option value="owasp_top_10">OWASP Top 10</option>
            <option value="web_infrastructure">Web Infrastructure</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Plugins</label>
          <div className="checkbox-group">
            {['sqli', 'xss', 'file_inclusion', 'path_traversal', 'code_injection', 'xpath_injection'].map(plugin => (
              <label key={plugin} className="checkbox-label">
                <input type="checkbox" checked={plugins.includes(plugin)} onChange={() => togglePlugin(plugin)} disabled={isScanning} className="neon-checkbox" />
                <span>{plugin.replace(/_/g, ' ')}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Username</label>
          <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="username" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Proxy (optional)</label>
          <input type="text" value={proxy} onChange={(e) => setProxy(e.target.value)} placeholder="http://proxy:8080" className="glass-input neon-input" disabled={isScanning} />
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button type="submit" className={`scan-button neon-button ${isScanning ? 'pulsing' : ''}`}>
          {isScanning ? 'Stop Scan' : 'Start w3af Scan'}
        </button>
      </form>
    </div>
  );
};

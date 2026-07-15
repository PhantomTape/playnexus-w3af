import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel glass-panel">
        <h2 className="panel-title">Scan Results</h2>
        <div className="empty-state">
          <div className="empty-icon">🛡️</div>
          <h3>No Results Yet</h3>
          <p>Start a w3af scan to discover web security issues.</p>
        </div>
      </div>
    );
  }

  const vulnsBySeverity = result.vulnerabilities?.reduce((acc: any, v: any) => {
    acc[v.severity] = (acc[v.severity] || 0) + 1;
    return acc;
  }, {}) || {};

  return (
    <div className="results-panel glass-panel">
      <h2 className="panel-title">Scan Results</h2>
      <div className="results-summary">
        <div className="summary-item">
          <strong>Status:</strong> <span className={`status-${result.status}`}>{result.status}</span>
        </div>
        {result.duration && (
          <div className="summary-item">
            <strong>Duration:</strong> {result.duration} seconds
          </div>
        )}
        {result.vulnerabilities && (
          <div className="summary-item">
            <strong>Vulnerabilities:</strong> {result.vulnerabilities.length}
          </div>
        )}
        {Object.keys(vulnsBySeverity).length > 0 && (
          <div className="summary-item">
            <strong>By Severity:</strong>
            {Object.entries(vulnsBySeverity).map(([sev, count]: [string, any]) => (
              <span key={sev} className={`severity-badge ${sev}`} style={{ marginLeft: '10px' }}>
                {sev}: {count}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="results-content">
        {result.vulnerabilities && result.vulnerabilities.length > 0 ? (
          <div className="vulnerabilities-section">
            <h3 style={{ color: '#00ffff', marginBottom: '15px' }}>Vulnerabilities</h3>
            <div className="vulnerabilities-list" style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {result.vulnerabilities.map((vuln: any, index: number) => (
                <div key={index} className={`vuln-card glass-card severity-${vuln.severity}`}>
                  <div className="vuln-header">
                    <div className="vuln-type">{vuln.name}</div>
                    <div className={`vuln-severity ${vuln.severity}`}>{vuln.severity.toUpperCase()}</div>
                  </div>
                  <div className="vuln-details">
                    <div className="detail-row">
                      <span className="detail-label">URL:</span>
                      <span className="detail-value">{vuln.url}</span>
                    </div>
                    {vuln.method && (
                      <div className="detail-row">
                        <span className="detail-label">Method:</span>
                        <span className="detail-value">{vuln.method}</span>
                      </div>
                    )}
                    {vuln.parameter && (
                      <div className="detail-row">
                        <span className="detail-label">Parameter:</span>
                        <span className="detail-value">{vuln.parameter}</span>
                      </div>
                    )}
                    <div className="detail-row">
                      <span className="detail-label">Description:</span>
                      <span className="detail-value">{vuln.description}</span>
                    </div>
                    {vuln.solution && (
                      <div className="detail-row">
                        <span className="detail-label">Solution:</span>
                        <span className="detail-value">{vuln.solution}</span>
                      </div>
                    )}
                    {vuln.references && vuln.references.length > 0 && (
                      <div className="detail-row">
                        <span className="detail-label">References:</span>
                        <span className="detail-value">
                          {vuln.references.map((ref: string, i: number) => (
                            <a key={i} href={ref} target="_blank" rel="noopener noreferrer" style={{ color: '#00ffff', marginRight: '10px' }}>{ref}</a>
                          ))}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {result.plugins && result.plugins.length > 0 ? (
          <div className="plugins-section" style={{ marginTop: '30px' }}>
            <h3 style={{ color: '#00ffff', marginBottom: '15px' }}>Plugin Results</h3>
            {result.plugins.map((plugin: any, index: number) => (
              <div key={index} className="plugin-card glass-card">
                <div className="plugin-header">
                  <div className="plugin-name">{plugin.name}</div>
                  <div className="plugin-status">{plugin.status}</div>
                </div>
                <div className="plugin-details">
                  <div className="detail-row">
                    <span className="detail-label">Findings:</span>
                    <span className="detail-value">{plugin.findings}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
};

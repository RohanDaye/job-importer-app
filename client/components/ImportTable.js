import React from 'react';

const ImportTable = ({ logs }) => {
  if (logs.length === 0) return <p>No import history available.</p>;

  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
      <thead>
        <tr style={{ backgroundColor: '#f0f0f0' }}>
          <th style={thStyle}>Timestamp</th>
          <th style={thStyle}>File URL</th>
          <th style={thStyle}>Total</th>
          <th style={thStyle}>New</th>
          <th style={thStyle}>Updated</th>
          <th style={thStyle}>Failed</th>
        </tr>
      </thead>
      <tbody>
        {logs.map((log, index) => {
          const dateValue = log.importDateTime || log.timestamp;
          const isUrl = typeof log.fileName === 'string' && /^https?:\/\//i.test(log.fileName);
          return (
            <tr key={log._id || index} style={{ textAlign: 'center', borderBottom: '1px solid #ddd' }}>
              <td style={tdStyle}>{dateValue ? new Date(dateValue).toLocaleString() : 'N/A'}</td>
              <td style={tdStyle}>
                {isUrl ? (
                  <a href={log.fileName} target="_blank" rel="noreferrer">{log.fileName}</a>
                ) : (
                  log.fileName
                )}
              </td>
              <td style={tdStyle}>{log.totalFetched}</td>
              <td style={tdStyle}>{log.newJobs}</td>
              <td style={tdStyle}>{log.updatedJobs}</td>
              <td style={tdStyle}>{log.failedJobs?.length || 0}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

const thStyle = {
  padding: '10px',
  borderBottom: '2px solid #ccc'
};

const tdStyle = {
  padding: '10px'
};

export default ImportTable;

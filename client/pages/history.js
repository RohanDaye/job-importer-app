import { useEffect, useState } from 'react';
import { getImportHistory } from '../services/api';
import ImportTable from '../components/ImportTable';

export default function HistoryPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLogs() {
      try {
        const data = await getImportHistory();
        setLogs(data);
      } catch (error) {
        console.error("Failed to fetch logs", error);
      } finally {
        setLoading(false);
      }
    }

    fetchLogs();
  }, []);

  return (
    <div style={{ padding: '30px', fontFamily: 'sans-serif' }}>
      <h1>📜 Import History</h1>
      {loading ? <p>Loading...</p> : <ImportTable logs={logs} />}
    </div>
  );
}

import { useState } from 'react';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import { getToken } from './api.js';

export default function App() {
  const [authed, setAuthed] = useState(() => Boolean(getToken()));

  return (
    <div className={`appShell${authed ? ' appShellWide' : ''}`}>
      {authed ? (
        <Dashboard />
      ) : (
        <Login onSuccess={() => setAuthed(true)} />
      )}
    </div>
  );
}

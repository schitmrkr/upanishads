import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useUpanishadList } from '../viewmodels/useUpanishads';
import './HomeView.css';

export default function HomeView() {
  const list = useUpanishadList();
  const [q, setQ] = useState('');
  const filtered = list.filter(u =>
    u.name.toLowerCase().includes(q.toLowerCase()) ||
    u.sanskrit.includes(q) ||
    u.description.toLowerCase().includes(q.toLowerCase())
  );
  return (
      <div className="home">
      <div className="home-header">
        <span className="om">ॐ</span>
        <h1 className="home-title">Upanishads</h1>
        <p className="home-subtitle">Ancient wisdom, modern reading</p>
      </div>
      <input className="search" placeholder="Search upanishads..." value={q} onChange={e => setQ(e.target.value)} />
      <div className="grid">
        {filtered.map(u => (
          <Link to={`/read/${u.id}`} className="card" key={u.id}>
            <div className="card-sanskrit">{u.sanskrit}</div>
            <div className="card-name">{u.name}</div>
            <div className="card-desc">{u.description}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
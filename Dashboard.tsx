import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import { Link } from 'react-router-dom';
import useStore from '../store/useStore';

export default function Dashboard() {
  const [projects, setProjects] = useState<any[]>([]);
  const [title, setTitle] = useState('');
  const token = useStore(state => state.token);

  const fetch = async () => {
    const res = await API.get('/projects');
    setProjects(res.data);
  };
  useEffect(() => { if (token) fetch(); }, [token]);

  const create = async (e:any) => {
    e.preventDefault();
    const res = await API.post('/projects', { title });
    setProjects(prev => [...prev, res.data]);
    setTitle('');
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl mb-4">Projects</h1>
      <form onSubmit={create} className="mb-4">
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="New project title" className="p-2 border mr-2" />
        <button className="p-2 bg-blue-600 text-white">Create</button>
      </form>
      <div className="grid grid-cols-1 gap-4">
        {projects.map(p => (
          <Link to={`/projects/${p._id}`} key={p._id} className="p-4 border rounded bg-white">
            <h3 className="font-bold">{p.title}</h3>
            <p className="text-sm">{p.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

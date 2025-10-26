import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api/axios';

export default function ProjectPage() {
  const { id } = useParams();
  const [project, setProject] = useState<any>(null);
  const [tasks, setTasks] = useState<any[]>([]);
  const [filter, setFilter] = useState('');
  const [title, setTitle] = useState('');

  const fetch = async () => {
    const p = await API.get(`/projects/${id}`);
    setProject(p.data);
    const t = await API.get(`/tasks?projectId=${id}` + (filter ? `&status=${filter}` : ''));
    setTasks(t.data);
  };

  useEffect(() => { if (id) fetch(); }, [id, filter]);

  const addTask = async (e:any) => {
    e.preventDefault();
    await API.post('/tasks', { title, projectId: id });
    setTitle('');
    fetch();
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {project && (
        <>
          <h1 className="text-2xl">{project.title}</h1>
          <p className="mb-4">{project.description}</p>

          <div className="mb-4">
            <label>Filter: </label>
            <select value={filter} onChange={e => setFilter(e.target.value)} className="p-2 border">
              <option value="">All</option>
              <option value="todo">Todo</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>

          <form onSubmit={addTask} className="mb-4">
            <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Task title" className="p-2 border mr-2" />
            <button className="p-2 bg-blue-600 text-white">Add Task</button>
          </form>

          <ul>
            {tasks.map(t => (
              <li key={t._id} className="p-2 border mb-2 bg-white">
                <div className="flex justify-between">
                  <div>
                    <div className="font-bold">{t.title}</div>
                    <div className="text-sm">{t.description}</div>
                  </div>
                  <div>{t.status}</div>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

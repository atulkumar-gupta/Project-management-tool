import React, { useState } from 'react';
import API from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const submit = async (e:any) => {
    e.preventDefault();
    await API.post('/auth/register', { email, password });
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={submit} className="w-96 p-6 bg-white rounded shadow">
        <h2 className="text-xl mb-4">Register</h2>
        <input className="w-full mb-2 p-2 border" value={email} onChange={e => setEmail(e.target.value)} placeholder="email" />
        <input className="w-full mb-2 p-2 border" value={password} onChange={e => setPassword(e.target.value)} placeholder="password" type="password" />
        <button className="w-full p-2 bg-green-600 text-white">Register</button>
      </form>
    </div>
  );
}

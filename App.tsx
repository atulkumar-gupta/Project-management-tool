import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import ProjectPage from './pages/ProjectPage';
import Login from './pages/Login';
import Register from './pages/Register';
import useStore from './store/useStore';

function PrivateRoute({ children }: { children: JSX.Element }) {
  const token = useStore(state => state.token);
  return token ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login/>} />
      <Route path="/register" element={<Register/>} />
      <Route path="/" element={<PrivateRoute><Dashboard/></PrivateRoute>} />
      <Route path="/projects/:id" element={<PrivateRoute><ProjectPage/></PrivateRoute>} />
    </Routes>
  );
}

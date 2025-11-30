import { useState } from 'react';
import Card from './components/Card';
import { login } from './api';
import { useNavigate } from 'react-router-dom';

export default function Login({ setToken }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  async function onSubmit(e) {
    e.preventDefault();
    try {
      const t = await login(form.username, form.password);
      setToken(t.access);
      navigate('/dashboard');
    } catch (e) {
      alert('登录失败：' + e.message);
    }
  }

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <Card title="登录">
        <form onSubmit={onSubmit}>
          <div className="field">
            <label>用户名</label>
            <input
              className="input"
              value={form.username}
              onChange={e => setForm({ ...form, username: e.target.value })}
            />
          </div>
          <div className="field">
            <label>密码</label>
            <input
              type="password"
              className="input"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
            />
          </div>
          <button className="btn" type="submit">登录</button>
        </form>
      </Card>
    </div>
  );
}

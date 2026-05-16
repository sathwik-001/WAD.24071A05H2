import { useState } from 'react';

function Login({ onLogin }) {
  const [email, setEmail] = useState('jane@example.com');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email || !password) {
      return;
    }
    onLogin({ email });
  };

  return (
    <section className="page login-page">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="card form-card">
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>
        <button type="submit">Sign In</button>
      </form>
    </section>
  );
}

export default Login;

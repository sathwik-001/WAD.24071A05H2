import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import NavBar from './components/NavBar.jsx';
import Login from './pages/Login.jsx';
import AccountDetails from './pages/AccountDetails.jsx';
import History from './pages/History.jsx';
import FundTransfer from './pages/FundTransfer.jsx';
import Contact from './pages/Contact.jsx';

function App() {
  const [user, setUser] = useState(null);
  const [accounts] = useState([
    { id: '12345678', type: 'Checking', balance: 5400.75 },
    { id: '98765432', type: 'Savings', balance: 12890.5 },
  ]);
  const [history] = useState([
    { id: 1, date: '2026-05-16', description: 'Salary deposit', amount: 3200.0, type: 'credit' },
    { id: 2, date: '2026-05-14', description: 'Groceries', amount: 132.45, type: 'debit' },
    { id: 3, date: '2026-05-12', description: 'Utility bill', amount: 90.0, type: 'debit' },
  ]);

  const handleLogin = ({ email }) => {
    setUser({ name: 'SathwikH2', email });
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <BrowserRouter>
      <div className="app-shell">
        <header>
          <h1>Banking System</h1>
          {user && <button onClick={handleLogout} className="logout-button">Logout</button>}
        </header>

        <NavBar isAuthenticated={Boolean(user)} />

        <main>
          <Routes>
            <Route path="/" element={user ? <Navigate to="/account" /> : <Login onLogin={handleLogin} />} />
            <Route path="/login" element={user ? <Navigate to="/account" /> : <Login onLogin={handleLogin} />} />
            <Route path="/account" element={user ? <AccountDetails user={user} accounts={accounts} /> : <Navigate to="/login" />} />
            <Route path="/history" element={user ? <History history={history} /> : <Navigate to="/login" />} />
            <Route path="/transfer" element={user ? <FundTransfer accounts={accounts} /> : <Navigate to="/login" />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <footer className="app-footer">
          24071A05H2 @external 2025-26
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;

import { useState } from 'react';

function FundTransfer({ accounts }) {
  const [fromAccount, setFromAccount] = useState(accounts[0]?.id || '');
  const [toAccount, setToAccount] = useState(accounts[1]?.id || '');
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!amount || !fromAccount || !toAccount || fromAccount === toAccount) {
      setMessage('Please choose different accounts and enter an amount.');
      return;
    }
    setMessage(`Transfer request sent: $${parseFloat(amount).toFixed(2)} from ${fromAccount} to ${toAccount}`);
    setAmount('');
  };

  return (
    <section className="page">
      <h2>Fund Transfer</h2>
      <div className="card form-card">
        <form onSubmit={handleSubmit}>
          <label>
            From Account
            <select value={fromAccount} onChange={(event) => setFromAccount(event.target.value)}>
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.type} ({account.id})
                </option>
              ))}
            </select>
          </label>
          <label>
            To Account
            <select value={toAccount} onChange={(event) => setToAccount(event.target.value)}>
              {accounts.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.type} ({account.id})
                </option>
              ))}
            </select>
          </label>
          <label>
            Amount
            <input
              type="number"
              min="1"
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
          </label>
          <button type="submit">Send Transfer</button>
        </form>
        {message && <div className="notice">{message}</div>}
      </div>
    </section>
  );
}

export default FundTransfer;

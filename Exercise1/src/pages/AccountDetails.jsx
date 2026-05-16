function AccountDetails({ user, accounts }) {
  return (
    <section className="page">
      <h2>Account Details</h2>
      <div className="card">
        <p>Welcome, <strong>{user.name}</strong></p>
        <p>Email: {user.email}</p>
      </div>
      <div className="card account-list">
        <h3>Your Accounts</h3>
        {accounts.map((account) => (
          <div key={account.id} className="account-item">
            <div>
              <strong>{account.type}</strong>
              <div>ID: {account.id}</div>
            </div>
            <div className="balance">${account.balance.toFixed(2)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AccountDetails;

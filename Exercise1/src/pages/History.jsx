function History({ history }) {
  return (
    <section className="page">
      <h2>Transaction History</h2>
      <div className="card table-card">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item) => (
              <tr key={item.id}>
                <td>{item.date}</td>
                <td>{item.description}</td>
                <td className={item.type}>{item.type === 'debit' ? `- $${item.amount.toFixed(2)}` : `+ $${item.amount.toFixed(2)}`}</td>
                <td>{item.type}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default History;

const ExpenseList = ({
  expenses,
  category,
  setCategory,
  sort,
  setSort,
  categories = [],
}) => {
  // 💰 Calculate total based on visible (filtered) expenses
  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  return (
    <div className="card">
      {/* FILTER + SORT CONTROLS */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
        
        {/* Category Filter */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {/* Sort Control */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="date_desc">Newest First</option>
          <option value="date_asc">Oldest First</option>
        </select>
      </div>

      {/* EXPENSE TABLE */}
      {expenses.length === 0 ? (
        <p>No expenses found.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Description</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((e) => (
              <tr key={e.id}>
                <td>{e.date}</td>
                <td>{e.category}</td>
                <td>{e.description}</td>
                <td>₹{Number(e.amount).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* TOTAL */}
      <h3 style={{ marginTop: "15px" }}>
        Total: ₹{total.toFixed(2)}
      </h3>
    </div>
  );
};

export default ExpenseList;

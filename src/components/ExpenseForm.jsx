import { useState } from "react";

const ExpenseForm = () => {
  const [form, setForm] = useState({
    amount: "",
    category: "",
    description: "",
    date: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <div className="card">
      <h2>Add Expense</h2>

      <form onSubmit={handleSubmit}>
        <input name="amount" type="number" placeholder="Amount" onChange={handleChange} />
        <input name="category" placeholder="Category" onChange={handleChange} />
        <input name="description" placeholder="Description" onChange={handleChange} />
        <input name="date" type="date" onChange={handleChange} />

        <button type="submit">Add Expense</button>
      </form>
    </div>
  );
};

export default ExpenseForm;

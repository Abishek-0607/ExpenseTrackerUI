import { createExpense } from "../api/expenseApi";
import { useState } from "react";

const getTodayDate = () => {
  return new Date().toISOString().split("T")[0];
};

const ExpenseForm = ({ onSuccess }) => {
  const [form, setForm] = useState({
    amount: "",
    category: "",
    description: "",
    date: getTodayDate(),
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    // clear field error while typing
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.amount) {
      newErrors.amount = "Amount is required";
    } else if (Number(form.amount) <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    }

    if (!form.category.trim()) {
      newErrors.category = "Category is required";
    }

    if (!form.date) {
      newErrors.date = "Date is required";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    try {
      const id = crypto.randomUUID();

      await createExpense(form, id);

      // reset only non-date fields
      setForm({
        amount: "",
        category: "",
        description: "",
        date: form.date, // keep selected date
      });

      setErrors({});
      onSuccess();
    } catch (err) {
      console.error("Failed to create expense", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Add Expense</h2>

      <form onSubmit={handleSubmit} className="form">

        {/* Amount */}
        <div className="form-group">
          <input
            name="amount"
            placeholder="Amount"
            value={form.amount}
            onChange={handleChange}
            className={errors.amount ? "input-error" : ""}
          />
          {errors.amount && <p className="error">{errors.amount}</p>}
        </div>

        {/* Category */}
        <div className="form-group">
          <input
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            className={errors.category ? "input-error" : ""}
          />
          {errors.category && <p className="error">{errors.category}</p>}
        </div>

        {/* Description */}
        <div className="form-group">
          <input
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
          />
        </div>

        {/* Date + Button Row */}
        <div className="form-row">
          <div className="form-group">
            <input
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              className={errors.date ? "input-error" : ""}
            />
            {errors.date && <p className="error">{errors.date}</p>}
          </div>

          <button disabled={loading}>
            {loading ? "Adding..." : "Add Expense"}
          </button>
        </div>

      </form>
    </div>
  );
};

export default ExpenseForm;

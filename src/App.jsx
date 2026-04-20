import ExpenseForm from "./components/ExpenseForm";
import { useState, useEffect, useRef } from "react";
import { getExpenses } from "./api/expenseApi";

function App() {
  const [expenses, setExpenses] = useState([]);
  const didFetch = useRef(false);

  const fetchExpenses = async () => {
    try {
      const res = await getExpenses();
      setExpenses(res.data);
    } catch {
      console.error("Failed to fetch expenses");
    }
  };

  // initial load
  useEffect(() => {
    if (didFetch.current) return;
    didFetch.current = true;

    fetchExpenses();
  }, []);

  return (
    <div className="container">
      <h1>Expense Tracker</h1>
      <ExpenseForm onSuccess={fetchExpenses}/>
    </div>
  );
}

export default App;

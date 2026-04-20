import ExpenseForm from "./components/ExpenseForm";
import { useState, useEffect, useRef } from "react";
import { getExpenses, getCategories } from "./api/expenseApi";
import ExpenseList from "./components/ExpenseList";

function App() {
  const [expenses, setExpenses] = useState([]);
  const didFetch = useRef(false);
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [sort, setSort] = useState("date_desc");

  const fetchExpenses = async () => {
    const res = await getExpenses({
      category: category || undefined,
      sort,
    });
    setExpenses(res.data);
  };

  const fetchCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data);
    } catch {
      console.error("Failed to fetch categories");
    }
  };

  // initial load
  useEffect(() => {
    if (didFetch.current) return;
    didFetch.current = true;

    fetchExpenses();
    fetchCategories();
  }, [category, sort]);

  return (
    <div className="container">
      <h1>Expense Tracker</h1>
      <ExpenseForm onSuccess={fetchExpenses}/>
      <ExpenseList
        expenses={expenses}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
        categories={categories}
      />
    </div>
  );
}

export default App;

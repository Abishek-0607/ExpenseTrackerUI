import { useEffect, useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import { getExpenses, getCategories } from "./api/expenseApi";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("date_desc");
  const [categories, setCategories] = useState([]);

  // Reusable function (used by form)
  const fetchExpenses = async () => {
    try {
      const res = await getExpenses({
        category: category || undefined,
        sort,
      });
      setExpenses(res.data);
    } catch {
      console.error("Failed to fetch expenses");
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await getCategories();
      setCategories(res.data);
    } catch {
      console.error("Failed to fetch categories");
    }
  };

  useEffect(() => {
    const loadExpenses = async () => {
      await fetchExpenses();
    };

    loadExpenses();
  }, [category, sort]);

  useEffect(() => {
    const loadCategories = async () => {
      await fetchCategories();
    };

    loadCategories();
  }, []);

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <ExpenseForm onSuccess={()=> {
          fetchExpenses();
          fetchCategories();
        }
      } />
      <br/>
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

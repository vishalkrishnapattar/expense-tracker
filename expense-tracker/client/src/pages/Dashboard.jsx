import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Dashboard() {
  const navigate = useNavigate();
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const token = localStorage.getItem("token");

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // Fetch expenses
  const fetchExpenses = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/expenses",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setExpenses(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // Add expense
  const handleAddExpense = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/expenses",
        { title, amount, category },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setTitle("");
      setAmount("");
      setCategory("");
      fetchExpenses();
    } catch (error) {
      console.log(error);
    }
  };

  // Delete expense
  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/expenses/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      fetchExpenses();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <h2>Expense Dashboard</h2>

      <button
        onClick={handleLogout}
        style={{ marginBottom: "20px" }}
      >
        Logout
      </button>

      <form onSubmit={handleAddExpense}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />

        <button type="submit">Add Expense</button>
      </form>

      <hr />

      <h3>Your Expenses</h3>

      {expenses.length === 0 ? (
        <p>No expenses yet.</p>
      ) : (
        expenses.map((expense) => (
          <div key={expense._id} className="expense-item">
            <span>
              <strong>{expense.title}</strong> - ₹{expense.amount} ({expense.category})
            </span>
            <button onClick={() => handleDelete(expense._id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;

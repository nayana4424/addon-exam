import { useState, useEffect } from "react";

const API_URL = "http://localhost:5000/api/expenses";

export default function App() {
  const [page, setPage] = useState("form");
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setExpenses(data);
    } catch (err) {
      console.log("Backend not connected");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const expenseData = { title, amount, category, date };

    if (editingId) {
      await fetch(`${API_URL}/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(expenseData),
      });
      setEditingId(null);
      alert("Expense updated!");
    } else {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(expenseData),
      });
      alert("Expense added!");
    }

    setTitle("");
    setAmount("");
    setCategory("Food");
    setDate("");
    fetchExpenses();
  };

  const handleEdit = (expense) => {
    setEditingId(expense._id);
    setTitle(expense.title);
    setAmount(expense.amount);
    setCategory(expense.category);
    setDate(expense.date?.slice(0, 10));
    setPage("form");
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this expense?")) {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      fetchExpenses();
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setTitle("");
    setAmount("");
    setCategory("Food");
    setDate("");
  };

  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html, body, #root {
          width: 100%;
          min-height: 100vh;
          font-family: Arial, sans-serif;
          background-color: #f0f2f5;
        }

        
        .navbar {
          width: 100%;
          background-color: #1e2a38;
          padding: 0 40px;
          display: flex;
          align-items: center;
          height: 60px;
          position: sticky;
          top: 0;
          z-index: 100;
          box-shadow: 0 2px 6px rgba(0,0,0,0.3);
        }

        .navbar-brand {
          color: white;
          font-size: 20px;
          font-weight: bold;
          margin-right: auto;
        }

        .nav-links {
          display: flex;
          gap: 8px;
        }

        .nav-btn {
          color: #aab4be;
          font-size: 14px;
          cursor: pointer;
          padding: 8px 18px;
          border-radius: 5px;
          border: none;
          background: none;
          font-family: Arial, sans-serif;
          font-weight: bold;
          transition: all 0.2s;
        }

        .nav-btn:hover {
          background-color: #2d3e50;
          color: white;
        }

        .nav-btn.active {
          background-color: #1a73e8;
          color: white;
        }

        
        .page-wrapper {
          width: 100%;
          min-height: calc(100vh - 60px);
          padding: 40px 60px;
        }

        .page-title {
          font-size: 26px;
          font-weight: bold;
          color: #1e2a38;
          margin-bottom: 25px;
        }

        /* FORM */
        .form-card {
          background-color: white;
          border-radius: 10px;
          padding: 35px 40px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.08);
          max-width: 600px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group label {
          display: block;
          font-weight: bold;
          color: #333;
          margin-bottom: 7px;
          font-size: 14px;
        }

        .form-group input,
        .form-group select {
          width: 100%;
          padding: 10px 14px;
          border: 1px solid #ccc;
          border-radius: 6px;
          font-size: 14px;
          outline: none;
          color: #333;
          background-color: #fafafa;
          transition: border 0.2s;
        }

        .form-group input:focus,
        .form-group select:focus {
          border-color: #1a73e8;
          background-color: white;
        }

        .btn-row {
          display: flex;
          gap: 12px;
          margin-top: 25px;
        }

        button {
          padding: 10px 24px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-size: 14px;
          font-weight: bold;
          color: white;
          font-family: Arial, sans-serif;
          transition: background-color 0.2s;
        }

        .btn-add    { background-color: #1a73e8; }
        .btn-add:hover { background-color: #1558b0; }

        .btn-update { background-color: #f57c00; }
        .btn-update:hover { background-color: #c76200; }

        .btn-cancel { background-color: #888; }
        .btn-cancel:hover { background-color: #666; }

        
        .stats-row {
          display: flex;
          gap: 20px;
          margin-bottom: 25px;
        }

        .stat-card {
          background-color: white;
          border-radius: 10px;
          padding: 20px 30px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
          flex: 1;
          text-align: center;
        }

        .stat-label {
          font-size: 13px;
          color: #888;
          margin-bottom: 6px;
        }

        .stat-value {
          font-size: 28px;
          font-weight: bold;
          color: #1a73e8;
        }

        
        .table-card {
          background-color: white;
          border-radius: 10px;
          padding: 25px 30px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.08);
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        thead {
          background-color: #1e2a38;
          color: white;
        }

        th {
          padding: 13px 16px;
          text-align: left;
          font-size: 14px;
          font-weight: bold;
        }

        td {
          padding: 12px 16px;
          font-size: 14px;
          color: #444;
          border-bottom: 1px solid #eee;
        }

        tbody tr:hover {
          background-color: #f5f8ff;
        }

        .btn-edit {
          background-color: #2196f3;
          padding: 6px 16px;
          font-size: 13px;
          margin-right: 8px;
        }
        .btn-edit:hover { background-color: #1565c0; }

        .btn-delete {
          background-color: #757575;
          padding: 6px 16px;
          font-size: 13px;
        }
        .btn-delete:hover { background-color: #424242; }

        .category-badge {
          display: inline-block;
          padding: 3px 10px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: bold;
          background-color: #e8f0fe;
          color: #1a73e8;
        }

        .no-data {
          text-align: center;
          color: #aaa;
          padding: 40px 0;
          font-size: 15px;
        }
      `}</style>

     
      <div className="navbar">
        <span className="navbar-brand">Expense Tracker</span>
        <div className="nav-links">
          <button
            className={`nav-btn ${page === "form" ? "active" : ""}`}
            onClick={() => setPage("form")}
          >
            Add Expense
          </button>
          <button
            className={`nav-btn ${page === "dashboard" ? "active" : ""}`}
            onClick={() => setPage("dashboard")}
          >
            Expense Dashboard
          </button>
        </div>
      </div>

     
      {page === "form" && (
        <div className="page-wrapper">
          <h2 className="page-title">{editingId ? "Edit Expense" : "Add Expense"}</h2>
          <div className="form-card">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter title"
                  required
                />
              </div>

              <div className="form-group">
                <label>Amount (Rs.)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount"
                  required
                />
              </div>

              <div className="form-group">
                <label>Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option>Food</option>
                  <option>Travel</option>
                  <option>Bills</option>
                  <option>Shopping</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <div className="btn-row">
                {editingId ? (
                  <>
                    <button type="submit" className="btn-update">Update Expense</button>
                    <button type="button" className="btn-cancel" onClick={handleCancel}>Cancel</button>
                  </>
                ) : (
                  <button type="submit" className="btn-add">Add Expense</button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}

     
      {page === "dashboard" && (
        <div className="page-wrapper">
          <h2 className="page-title">Expense Dashboard</h2>

          

          <div className="table-card">
            {expenses.length === 0 ? (
              <p className="no-data">No expenses found. Go to Add Expense to add one.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Title</th>
                    <th>Amount</th>
                    <th>Category</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {expenses.map((expense, index) => (
                    <tr key={expense._id}>
                      <td>{index + 1}</td>
                      <td>{expense.title}</td>
                      <td>Rs. {Number(expense.amount).toLocaleString()}</td>
                      <td>
                        <span className="category-badge">{expense.category}</span>
                      </td>
                      <td>{expense.date?.slice(0, 10)}</td>
                      <td>
                        <button className="btn-edit" onClick={() => handleEdit(expense)}>Edit</button>
                        <button className="btn-delete" onClick={() => handleDelete(expense._id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}
    </>
  );
}
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const CATEGORIES = ["Food", "Travel", "Bills", "Shopping", "Other"]

const Add = () => {
  const [input, setInput] = useState({ title: "", amount: "", category: "Food", date: "" })
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (location.state !== null) {
      const val = location.state.val
      setInput({
        title: val.title,
        amount: val.amount,
        category: val.category,
        date: val.date?.split("T")[0] || val.date,
      })
    }
  }, [])

  const inputHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value })
  }

  const submitHandler = () => {
    if (!input.title || !input.amount || !input.date) {
      alert("Please fill all fields")
      return
    }
    if (location.state !== null) {
      axios.put("http://localhost:3004/update/" + location.state.val._id, input)
        .then((res) => { alert(res.data.message); navigate("/view") })
    } else {
      axios.post("http://localhost:3004/add", input)
        .then((res) => { alert(res.data.message); navigate("/view") })
    }
  }

  const isEdit = location.state !== null

  return (
    <>
      <style>{css}</style>

      {/* Navbar */}
      <nav className="navbar">
        <span className="nav-logo"> Expense Tracker</span>
        <button className="nav-btn" onClick={() => navigate("/view")}>
          View Expenses
        </button>
      </nav>

      <div className="page">
        <div className="form-card">
          <h2 className="form-title">{isEdit ? 'Edit Expense' : 'Add Expense'}</h2>

          <div className="field">
            <label className="label">Title</label>
            <input
              className="input"
              type="text"
              name="title"
              placeholder="e.g. Grocery shopping"
              value={input.title}
              onChange={inputHandler}
            />
          </div>

          <div className="field">
            <label className="label">Amount</label>
            <input
              className="input"
              type="number"
              name="amount"
              placeholder="0.00"
              min="0"
              value={input.amount}
              onChange={inputHandler}
            />
          </div>

          <div className="field">
            <label className="label">Category</label>
            <select className="input" name="category" value={input.category} onChange={inputHandler}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div className="field">
            <label className="label">Date</label>
            <input
              className="input"
              type="date"
              name="date"
              value={input.date}
              onChange={inputHandler}
            />
          </div>

          <div className="form-actions">
            <button className="btn-primary" onClick={submitHandler}>
              {isEdit ? 'Update Expense' : 'Add Expense'}
            </button>
            <button className="btn-outline" onClick={() => navigate("/view")}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: Inter, sans-serif; background: #f9fafb; }

  /* Navbar */
  .navbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 1.5rem;
    height: 56px;
    background: #0f8499;
    position: sticky;
    top: 0;
    z-index: 100;
  }
  .nav-logo {
    font-size: 1rem;
    font-weight: 700;
    color: #fff;
  }
  .nav-btn {
    background: #fff;
    color: #0f8499;
    border: none;
    border-radius: 6px;
    padding: 0.45rem 1rem;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
    font-family: Inter, sans-serif;
    transition: background 0.15s;
  }
  .nav-btn:hover { background: #dbeafe; }

  .page {
    min-height: calc(100vh - 56px);
    background: #f9fafb;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem 1rem;
  }
  .form-card {
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 14px;
    padding: 2.5rem 2rem;
    width: 100%;
    max-width: 460px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.06);
  }
  .form-title {
    font-size: 1.35rem;
    font-weight: 700;
    color: #111827;
    margin-bottom: 1.75rem;
  }
  .field { display: flex; flex-direction: column; gap: 0.35rem; margin-bottom: 1.1rem; }
  .label { font-size: 0.8rem; font-weight: 500; color: #374151; }
  .input {
    border: 1px solid #d1d5db;
    border-radius: 8px;
    padding: 0.65rem 0.9rem;
    font-size: 0.875rem;
    color: #111827;
    outline: none;
    font-family: Inter, sans-serif;
    background: #fff;
    width: 100%;
    transition: border-color 0.15s, box-shadow 0.15s;
  }
  .input:focus { border-color: #0f8499; box-shadow: 0 0 0 3px rgba(37,99,235,0.1); }

  .form-actions { display: flex; gap: 0.75rem; margin-top: 1.25rem; }
  .btn-primary {
    flex: 1;
    background: #0f8499;
    color: #fff;
    border: none;
    border-radius: 8px;
    padding: 0.7rem;
    font-size: 0.9rem;
    font-weight: 600;
    cursor: pointer;
    font-family: Inter, sans-serif;
  }
  .btn-primary:hover { background: #0f8499; }
  .btn-outline {
    background: #fff;
    color: #374151;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    padding: 0.7rem 1.25rem;
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    font-family: Inter, sans-serif;
  }
  .btn-outline:hover { background: #f3f4f6; }
`

export default Add
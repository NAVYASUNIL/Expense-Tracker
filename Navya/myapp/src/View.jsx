import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const CATEGORY_STYLE = {
  Food:     { color: "#f97316", bg: "#fff7ed", border: "#fed7aa" },
  Travel:   { color: "#3b82f6", bg: "#eff6ff", border: "#bfdbfe" },
  Bills:    { color: "#8b5cf6", bg: "#f5f3ff", border: "#ddd6fe" },
  Shopping: { color: "#ec4899", bg: "#fdf2f8", border: "#fbcfe8" },
  Other:    { color: "#6b7280", bg: "#f9fafb", border: "#e5e7eb" },
}

const View = () => {
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => { fetchExpenses() }, [])

  const fetchExpenses = () => {
    setLoading(true)
    axios.get("http://localhost:3004/view")
      .then((res) => { setExpenses(res.data); setLoading(false) })
      .catch(() => setLoading(false))
  }

  const deleteExpense = (id) => {
    if (window.confirm("Delete this expense?")) {
      axios.delete("http://localhost:3004/delete/" + id)
        .then(() => fetchExpenses())
    }
  }

  const editExpense = (val) => {
    navigate("/add", { state: { val } })
  }

  return (
    <>
      <style>{css}</style>

      {/* Navbar */}
      <nav className="navbar">
        <span className="nav-logo"> Expense Tracker</span>
        <button className="nav-add-btn" onClick={() => navigate("/add")}>+ Add Expense</button>
      </nav>

      <div className="page">
        <div className="container">

          {/* Table */}
          <div className="table-card">
            <div className="table-top">
              <span className="table-heading">All Expenses</span>
              <span className="badge">{expenses.length} records</span>
            </div>

            {loading ? (
              <div className="empty"><p>Loading...</p></div>
            ) : expenses.length === 0 ? (
              <div className="empty">
                <div className="empty-icon">empty</div>
                <p>No expenses yet.</p>
                <button className="link-btn" onClick={() => navigate("/add")}>Add your first expense →</button>
              </div>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Id</th>
                      <th>Title</th>
                      <th>Amount</th>
                      <th>Category</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {expenses.map((exp, i) => {
                      const cat = CATEGORY_STYLE[exp.category] || CATEGORY_STYLE.Other
                      return (
                        <tr key={exp._id}>
                          <td className="td-num">{i + 1}</td>
                          <td className="td-title">{exp.title}</td>
                          <td className="td-amount">₹{Number(exp.amount).toLocaleString("en-IN")}</td>
                          <td>
                            <span className="cat-tag" style={{ color: cat.color, background: cat.bg, borderColor: cat.border }}>
                              {exp.category}
                            </span>
                          </td>
                          <td className="td-date">
                            {new Date(exp.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                          </td>
                          <td>
                            <div className="actions">
                              <button className="btn-edit" onClick={() => editExpense(exp)}>Edit</button>
                              <button className="btn-delete" onClick={() => deleteExpense(exp._id)}>Delete</button>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>
      </div>
    </>
  )
}

const css = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: sans-serif; background: #f3f4f6; }

  .navbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 1.5rem;
    height: 56px;
    background: #0f8499;
  }
  .nav-logo { font-size: 1rem; font-weight: 700; color: #fff; }
  .nav-add-btn {
    background: #fff;
    color: #0f8499;
    border: none;
    border-radius: 6px;
    padding: 0.45rem 1rem;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
  }
  .nav-add-btn:hover { background: #dbeafe; }

  .page { padding: 1.5rem 1rem 3rem; }
  .container { max-width: 960px; margin: 0 auto; }

  .table-card { background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; overflow: hidden; }
  .table-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.9rem 1.25rem;
    border-bottom: 1px solid #e5e7eb;
  }
  .table-heading { font-size: 0.9rem; font-weight: 600; color: #111827; }
  .badge { background: #eff6ff; color: #0f8499; font-size: 0.72rem; font-weight: 600; padding: 0.2rem 0.6rem; border-radius: 999px; }

  .table-wrap { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; }
  th {
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    color: #6b7280;
    padding: 0.65rem 1rem;
    text-align: left;
    background: #f9fafb;
    border-bottom: 1px solid #e5e7eb;
  }
  td {
    padding: 0.8rem 1rem;
    font-size: 0.875rem;
    color: #374151;
    border-bottom: 1px solid #f3f4f6;
    vertical-align: middle;
  }
  tbody tr:last-child td { border-bottom: none; }
  tbody tr:hover td { background: #f9fafb; }

  .td-num { color: #9ca3af; }
  .td-title { font-weight: 600; color: #111827; }
  .td-amount { font-weight: 700; color: #0f8499; }
  .td-date { color: #9ca3af; white-space: nowrap; }

  .cat-tag {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 500;
    padding: 0.2rem 0.6rem;
    border-radius: 999px;
    border: 1px solid;
  }

  .actions { display: flex; gap: 0.4rem; }
  .btn-edit {
    font-size: 0.78rem;
    padding: 0.3rem 0.65rem;
    border-radius: 5px;
    border: 1px solid #d1d5db;
    background: #fff;
    color: #374151;
    cursor: pointer;
  }
  .btn-edit:hover { background: #f3f4f6; }
  .btn-delete {
    font-size: 0.78rem;
    padding: 0.3rem 0.65rem;
    border-radius: 5px;
    border: 1px solid #fca5a5;
    background: #fff;
    color: #dc2626;
    cursor: pointer;
  }
  .btn-delete:hover { background: #fef2f2; }

  .empty { text-align: center; padding: 3rem 1rem; color: #9ca3af; }
  .empty-icon { font-size: 2rem; margin-bottom: 0.5rem; }
  .empty p { font-size: 0.875rem; margin-bottom: 0.5rem; }
  .link-btn {
    background: none; border: none; color: #56a7dd;
    font-size: 0.875rem; font-weight: 500; cursor: pointer;
  }
`

export default View
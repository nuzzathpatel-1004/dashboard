import { useEffect, useState } from "react";
import axios from "axios";

function Accounts() {
  const [fees, setFees] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [newFee, setNewFee] = useState({ studentName: "", amount: "", month: "" });
  const [newExpense, setNewExpense] = useState({ title: "", amount: "", category: "", expenseDate: "" });

  const fetchData = async () => {
    const feeRes = await axios.get("http://localhost:5000/api/fees");
    const expRes = await axios.get("http://localhost:5000/api/expenses");
    setFees(feeRes.data);
    setExpenses(expRes.data);
  };

  useEffect(() => { fetchData(); }, []);

  const addFee = async () => {
    await axios.post("http://localhost:5000/api/fees", newFee);
    setNewFee({ studentName: "", amount: "", month: "" });
    fetchData();
  };

  const addExpense = async () => {
    await axios.post("http://localhost:5000/api/expenses", newExpense);
    setNewExpense({ title: "", amount: "", category: "", expenseDate: "" });
    fetchData();
  };

  return (
    <div className="main-content"> {/* Ye line sabse important hai */}
      <h2>Accounts</h2>

      {/* Fees Section */}
      <h3>Fees Collection</h3>
      <input placeholder="Student Name" value={newFee.studentName} onChange={e => setNewFee({...newFee, studentName: e.target.value})} />
      <input placeholder="Amount" type="number" value={newFee.amount} onChange={e => setNewFee({...newFee, amount: e.target.value})} />
      <input placeholder="Month" value={newFee.month} onChange={e => setNewFee({...newFee, month: e.target.value})} />
      <button onClick={addFee}>Add Fee</button>

      <table border="1" style={{ marginTop: "10px", width: "100%" }}>
        <thead>
          <tr><th>Student</th><th>Amount</th><th>Month</th><th>Status</th></tr>
        </thead>
        <tbody>
          {fees.length === 0? <tr><td colSpan="4">No fees found</td></tr> :
            fees.map(f => <tr key={f.id}><td>{f.studentName}</td><td>{f.amount}</td><td>{f.month}</td><td>{f.status}</td></tr>)
          }
        </tbody>
      </table>

      {/* Expenses Section */}
      <h3 style={{ marginTop: "30px" }}>Expenses</h3>
      <input placeholder="Title" value={newExpense.title} onChange={e => setNewExpense({...newExpense, title: e.target.value})} />
      <input placeholder="Amount" type="number" value={newExpense.amount} onChange={e => setNewExpense({...newExpense, amount: e.target.value})} />
      <input placeholder="Category" value={newExpense.category} onChange={e => setNewExpense({...newExpense, category: e.target.value})} />
      <input type="date" value={newExpense.expenseDate} onChange={e => setNewExpense({...newExpense, expenseDate: e.target.value})} />
      <button onClick={addExpense}>Add Expense</button>

      <table border="1" style={{ marginTop: "10px", width: "100%" }}>
        <thead>
          <tr><th>Title</th><th>Amount</th><th>Category</th><th>Date</th></tr>
        </thead>
        <tbody>
          {expenses.length === 0? <tr><td colSpan="4">No expenses found</td></tr> :
            expenses.map(e => <tr key={e.id}><td>{e.title}</td><td>{e.amount}</td><td>{e.category}</td><td>{e.expenseDate}</td></tr>)
          }
        </tbody>
      </table>
    </div>
  );
}

export default Accounts;
import React, { useState, useEffect } from 'react';
const empty = { name: '', email: '', phone: '' };
export default function CRM() {
  const [customers, setCustomers] = useState(() => {
    try { const data = JSON.parse(localStorage.getItem('crm-customers')); return Array.isArray(data) ? data : []; }
    catch { return []; }
  });
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  useEffect(() => { localStorage.setItem('crm-customers', JSON.stringify(customers)); }, [customers]);
  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }
  function resetForm() { setForm(empty); setEditId(null); }
  function handleSubmit(e) {
    e.preventDefault();
    const customer = { name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim() };
    if (!customer.name || !customer.email || !customer.phone) return;
    if (editId !== null) {
      // Update an existing customer.
      setCustomers(prev => prev.map(c => c.id === editId ? { ...customer, id: editId } : c));
    } else {
      // Create a new customer.
      setCustomers(prev => [...prev, { ...customer, id: crypto.randomUUID() }]);
    }
    resetForm();
  }
  function editCustomer(c) {
    setForm({ name: c.name, email: c.email, phone: c.phone });
    setEditId(c.id);
  }
  function deleteCustomer(id) {
    if (!window.confirm('Delete this customer?')) return;
    setCustomers(prev => prev.filter(c => c.id !== id));
    if (editId === id) resetForm();
  }
  return <section><h1>Customer Management</h1>
    <form onSubmit={handleSubmit}>
      <label>Name<input name="name" value={form.name} onChange={handleChange} required /></label>
      <label>Email<input name="email" type="email" value={form.email} onChange={handleChange} required /></label>
      <label>Phone<input name="phone" type="tel" value={form.phone} onChange={handleChange} required /></label>
      <div className="actions"><button type="submit">{editId !== null ? 'Update Customer' : 'Add Customer'}</button>
      {editId !== null && <button type="button" onClick={resetForm}>Cancel</button>}</div>
    </form>
    <h2>Customers ({customers.length})</h2>
    {/* Read: display all customers. */}
    <div className="table-wrap"><table><thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Actions</th></tr></thead>
    <tbody>{customers.length === 0 ? <tr><td colSpan="4">No customers yet.</td></tr> : customers.map(c => <tr key={c.id}><td>{c.name}</td><td>{c.email}</td><td>{c.phone}</td><td><div className="actions"><button onClick={() => editCustomer(c)}>Edit</button><button onClick={() => deleteCustomer(c.id)}>Delete</button></div></td></tr>)}</tbody></table></div>
  </section>;
}

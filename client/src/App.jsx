
import { useEffect, useState } from 'react'
import './App.css'

const API = 'http://localhost:5002/api/applications'

function App() {
  const [applications, setApplications] = useState([])
  const [form, setForm] = useState({
    company: '',
    position: '',
    status: 'Applied'
  })
  const [error, setError] = useState('')

  const loadApplications = async () => {
    try {
      const response = await fetch(API)
      if (!response.ok) throw new Error('Could not load applications')
      setApplications(await response.json())
      setError('')
    } catch {
      setError('Cannot connect to backend or database. Check your server.')
    }
  }

  useEffect(() => {
    loadApplications()
  }, [])

  const addApplication = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (!response.ok) throw new Error('Unable to add application')
      setForm({ company: '', position: '', status: 'Applied' })
      loadApplications()
    } catch (err) {
      setError(err.message)
    }
  }

  const updateStatus = async (id, status) => {
    await fetch(`${API}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    })
    loadApplications()
  }

  const deleteApplication = async (id) => {
    if (!window.confirm('Delete this application?')) return
    await fetch(`${API}/${id}`, { method: 'DELETE' })
    loadApplications()
  }

  const count = (status) =>
    applications.filter((app) => app.status === status).length

  return (
    <main className="container">
      <header>
        <div>
          <h1>Student Placement Tracker</h1>
          <p>Track your job applications in one place.</p>
        </div>
        <span className="tag">PLACEMENT DASHBOARD</span>
      </header>

      <section className="stats">
        <article><h3>Total Applications</h3><strong>{applications.length}</strong></article>
        <article><h3>Applied</h3><strong>{count('Applied')}</strong></article>
        <article><h3>Interviews</h3><strong>{count('Interview')}</strong></article>
        <article><h3>Selected</h3><strong>{count('Selected')}</strong></article>
        <article><h3>Rejected</h3><strong>{count('Rejected')}</strong></article>
      </section>

      <section className="panel">
        <h2>Add Job Application</h2>
        <form onSubmit={addApplication}>
          <input
            placeholder="Company name"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            required
          />
          <input
            placeholder="Job position"
            value={form.position}
            onChange={(e) => setForm({ ...form, position: e.target.value })}
            required
          />
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option>Applied</option>
            <option>Interview</option>
            <option>Selected</option>
            <option>Rejected</option>
          </select>
          <button type="submit">Add Application</button>
        </form>
        {error && <p className="error">{error}</p>}
      </section>

      <section className="panel">
        <h2>My Applications</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Company</th>
                <th>Position</th>
                <th>Date Applied</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app._id}>
                  <td>{app.company}</td>
                  <td>{app.position}</td>
                  <td>{new Date(app.dateApplied).toLocaleDateString()}</td>
                  <td>
                    <select
                      value={app.status}
                      onChange={(e) => updateStatus(app._id, e.target.value)}
                    >
                      <option>Applied</option>
                      <option>Interview</option>
                      <option>Selected</option>
                      <option>Rejected</option>
                    </select>
                  </td>
                  <td>
                    <button className="delete" onClick={() => deleteApplication(app._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {applications.length === 0 && (
                <tr><td colSpan="5">No applications added yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}

export default App

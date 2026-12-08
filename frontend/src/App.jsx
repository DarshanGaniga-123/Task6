import { useEffect, useState } from 'react'
import { api, getToken } from './api'

const money = (value) => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 2
}).format(value ?? 0)

export default function App() {
  const [token, setToken] = useState(getToken())
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('banking_user') || 'null') } catch { return null }
  })
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ fullName: '', email: '', password: '' })
  const [account, setAccount] = useState(null)
  const [transactions, setTransactions] = useState([])
  const [amount, setAmount] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)

  async function refresh() {
    const [a, t] = await Promise.all([api.account(), api.transactions()])
    setAccount(a); setTransactions(t)
  }

  useEffect(() => {
    if (token) refresh().catch(err => setNotice(err.message))
  }, [token])

  function updateForm(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function authenticate(event) {
    event.preventDefault(); setBusy(true); setNotice('')
    try {
      const result = mode === 'register' ? await api.register(form) : await api.login(form)
      localStorage.setItem('banking_token', result.token)
      const profile = { fullName: result.fullName, email: result.email }
      localStorage.setItem('banking_user', JSON.stringify(profile))
      setUser(profile); setToken(result.token)
      setNotice(mode === 'register' ? 'Account created. Welcome!' : 'Login successful.')
    } catch (err) { setNotice(err.message) }
    finally { setBusy(false) }
  }

  function logout() {
    localStorage.removeItem('banking_token'); localStorage.removeItem('banking_user')
    setToken(null); setUser(null); setAccount(null); setTransactions([])
    setNotice('You have been signed out.')
  }

  async function transact(type) {
    const value = Number(amount)
    if (!Number.isFinite(value) || value <= 0) { setNotice('Enter an amount greater than zero.'); return }
    setBusy(true); setNotice('')
    try {
      if (type === 'deposit') await api.deposit(value)
      else await api.withdraw(value)
      setAmount(''); await refresh()
      setNotice(type === 'deposit' ? 'Deposit completed.' : 'Withdrawal completed.')
    } catch (err) { setNotice(err.message) }
    finally { setBusy(false) }
  }

  if (!token) return (
    <main className="auth-shell">
      <section className="brand-panel">
        <div className="brand-mark">N</div>
        <p className="eyebrow">NORTHSTAR FINANCIAL</p>
        <h1>Banking that moves with you.</h1>
        <p className="muted light">A secure, simple demo portal for everyday account management.</p>
        <div className="feature-list"><span>✓ Secure JWT sign-in</span><span>✓ Account overview</span><span>✓ Transaction history</span></div>
      </section>
      <section className="auth-panel">
        <div className="auth-card">
          <p className="eyebrow">WELCOME TO NORTHSTAR</p>
          <h2>{mode === 'login' ? 'Sign in to your account' : 'Create your account'}</h2>
          <p className="muted">Use the demo portal to manage your sample account.</p>
          <form onSubmit={authenticate}>
            {mode === 'register' && <label>Full name<input name="fullName" value={form.fullName} onChange={updateForm} required placeholder="Your full name" /></label>}
            <label>Email address<input name="email" type="email" value={form.email} onChange={updateForm} required placeholder="you@example.com" /></label>
            <label>Password<input name="password" type="password" minLength="6" value={form.password} onChange={updateForm} required placeholder="At least 6 characters" /></label>
            <button className="primary full" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Sign in securely' : 'Create account'}</button>
          </form>
          <p className="switch">{mode === 'login' ? 'New to Northstar?' : 'Already registered?'} <button className="link" onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setNotice('') }}>{mode === 'login' ? 'Create an account' : 'Sign in'}</button></p>
          {notice && <p className="notice">{notice}</p>}
          <p className="fine-print">Demo application only · Do not enter real banking credentials</p>
        </div>
      </section>
    </main>
  )

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-inline"><div className="brand-mark small">N</div><div><strong>Northstar</strong><small>FINANCIAL PORTAL</small></div></div>
        <div className="user-area"><span className="avatar">{(user?.fullName || 'U').slice(0,1).toUpperCase()}</span><span className="user-name">{user?.fullName || 'Customer'}</span><button className="outline" onClick={logout}>Sign out</button></div>
      </header>
      <div className="content">
        <div className="welcome-row"><div><p className="eyebrow">CUSTOMER OVERVIEW</p><h1>Good day, {user?.fullName?.split(' ')[0] || 'there'}.</h1><p className="muted">Here is your account at a glance.</p></div><a className="docs-link" href="http://localhost:8080/swagger-ui.html" target="_blank" rel="noreferrer">API documentation ↗</a></div>
        {notice && <div className="notice banner">{notice}</div>}
        <section className="summary-grid">
          <article className="balance-card"><div className="card-top"><span>AVAILABLE BALANCE</span><span className="live-dot">● DEMO</span></div><h2>{money(account?.balance)}</h2><p>Account number · {account?.accountNumber || 'Loading…'}</p></article>
          <article className="stat-card"><span className="stat-icon">↗</span><p className="muted">TOTAL TRANSACTIONS</p><h2>{transactions.length}</h2><small>Recorded in this demo account</small></article>
          <article className="stat-card"><span className="stat-icon">◈</span><p className="muted">ACCOUNT CURRENCY</p><h2>{account?.currency || 'INR'}</h2><small>Indian Rupee</small></article>
        </section>
        <section className="action-grid">
          <article className="panel"><div className="panel-heading"><div><p className="eyebrow">QUICK ACTIONS</p><h3>Move your money</h3></div><span className="panel-icon">⇄</span></div><label>Amount (₹)<input type="number" min="0.01" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} placeholder="Enter amount" /></label><div className="button-row"><button className="primary" disabled={busy} onClick={() => transact('deposit')}>＋ Deposit</button><button className="secondary" disabled={busy} onClick={() => transact('withdraw')}>− Withdraw</button></div><p className="fine-print">Demo transactions only. No real funds are moved.</p></article>
          <article className="panel security-panel"><p className="eyebrow">ACCOUNT SECURITY</p><h3>Your account is protected</h3><p className="muted">Your requests use a signed JWT bearer token and stateless Spring Security authentication.</p><div className="secure-tag">✓ Authenticated session</div></article>
        </section>
        <section className="panel transactions-panel"><div className="panel-heading"><div><p className="eyebrow">ACTIVITY</p><h3>Recent transactions</h3></div><span className="muted">{transactions.length} records</span></div>
          {transactions.length === 0 ? <div className="empty">No transactions yet. Make a deposit or withdrawal to get started.</div> :
            <div className="table-wrap"><table><thead><tr><th>TYPE</th><th>DATE & TIME</th><th>AMOUNT</th><th>STATUS</th></tr></thead><tbody>{transactions.map(t => <tr key={t.id}><td><span className={`type-pill ${t.type.toLowerCase()}`}>{t.type}</span></td><td>{new Date(t.createdAt).toLocaleString()}</td><td className="amount">{money(t.amount)}</td><td><span className="completed">Completed</span></td></tr>)}</tbody></table></div>}
        </section>
        <footer>Northstar Financial · Enterprise Java Full Stack Capstone · Educational demo</footer>
      </div>
    </main>
  )
}

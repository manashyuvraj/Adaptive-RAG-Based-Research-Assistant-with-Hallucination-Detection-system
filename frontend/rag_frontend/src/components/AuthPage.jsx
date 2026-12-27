import { useState } from 'react'
import '../App.css'

function AuthPage({ page }) {

  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')
  const isRegister = page === 'register'

  function switchPage() {
    window.location.hash = isRegister ? 'login' : 'register'
    setShowPassword(false)
    setMessage('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    if (isRegister && form.get('password') !== form.get('confirmPassword')) {
      setMessage('Passwords do not match.')
      return
    }
    setMessage('This form is ready. Connect a backend to enable account access.')
  }

  const passwordType = showPassword ? 'text' : 'password'

  return (
    <main className="auth-page">
      <div className="auth-panel">
        <section className="intro-panel">
          <h1>Adaptive RAG Research Assistant</h1>
          <p>Ask questions about your research papers and get answers with page citations and a confidence score.</p>
        </section>

        <section className="form-panel" aria-labelledby="form-title">
          <h2 id="form-title">{isRegister ? 'Create account' : 'Log in'}</h2>
          <form key={page} onSubmit={handleSubmit} onChange={() => setMessage('')}>
            {isRegister ? (
              <>
                <label className="field">
                  Full name
                  <input name="fullName" autoComplete="name" required />
                </label>
                <label className="field">
                  Email
                  <input name="email" type="email" autoComplete="email" required />
                </label>
              </>
            ) : (
              <label className="field">
                Username
                <input name="username" autoComplete="username" required />
              </label>
            )}
            <label className="field">
              {isRegister ? 'Password (at least 8 characters)' : 'Password'}
              <input name="password" type={passwordType} autoComplete={isRegister ? 'new-password' : 'current-password'} minLength={isRegister ? 8 : undefined} required />
            </label>
            {isRegister && (
              <label className="field">
                Confirm password
                <input name="confirmPassword" type={passwordType} autoComplete="new-password" required />
              </label>
            )}
            <label className="show-password">
              <input type="checkbox" checked={showPassword} onChange={(event) => setShowPassword(event.target.checked)} />
              Show password
            </label>
            <button className="submit-button" type="submit">{isRegister ? 'Create account' : 'Log in'}</button>
            {message && <p className="form-message" role="status">{message}</p>}
          </form>
          <p className="switch-page">
            {isRegister ? 'Already have an account?' : 'New here?'}{' '}
            <button type="button" onClick={switchPage}>{isRegister ? 'Log in' : 'Create an account'}</button>
          </p>
          <a className="back-home" href="#home">Back to home</a>
        </section>
      </div>
    </main>
  )
}

export default AuthPage




import { SlArrowRightCircle } from "react-icons/sl";
import { useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [messages, setMessages] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const BACKEND_API_URL = '/api/v1/hello'


  async function loadWithAxios() {
    setLoading(true)
    setError('')
    setMessages(null)

    try {
      const response = await axios.get(BACKEND_API_URL)
      setMessages(response.data)
    } catch (err) {
      setError(
        err.response
          ? `Server error: ${err.response.status}`
          : 'Cannot connect to backend. Please check your server.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="container">
      <header className="header">
        <div className="logo">API<span>Connect</span></div>
        <div className="status">
          <span className="status-dot"></span>
          Spring Boot
        </div>
      </header>

      <section className="hero">
        <p className="subtitle">BACKEND INTEGRATION</p>

        <h1>Connect your frontend<br />with your backend.</h1>

        <p className="description">
          A simple React interface to test your Spring Boot REST API.
        </p>

        <button
          className="api-button"
          onClick={loadWithAxios}
          disabled={loading}
        >
          {loading ? 'Connecting...' : 'Call API '}<span><SlArrowRightCircle/></span>
        </button>
      </section>

      <section className="response-card">
        <div className="card-header">
          <h2>API Response</h2>
          <span className="method">GET</span>
        </div>

        <div className="endpoint">
          <span>Endpoint</span>
          <code>/api/v1/hello</code>
        </div>

        <div className="response-body">
          {!messages && !error && !loading && (
            <p className="placeholder">
              Click "Call API" to get a response.
            </p>
          )}

          {loading && (
            <p className="placeholder">Waiting for backend response...</p>
          )}

          {messages && (
            <pre>
              {typeof messages === 'string'
                ? messages
                : JSON.stringify(messages, null, 2)}
            </pre>
          )}

          {error && <p className="error">{error}</p>}
        </div>
      </section>

      <footer>
        React + Axios <span>•</span> Spring Boot REST API
      </footer>
    </main>
  )
}

export default App

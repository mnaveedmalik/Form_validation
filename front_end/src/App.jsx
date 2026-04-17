// import React, { useState } from 'react';
import React, { useState } from 'react';
// import axios from 'axios';
import axios from 'axios';
// import AuthForm from './components/AuthForm';
import AuthForm from './components/AuthForm'; function App() {
  const [isLogin, setIsLogin] = useState(true); // Toggle between Login and Signup
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [message, setMessage] = useState({ text: '', type: '' }); // type: 'success' or 'error'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAuth = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' }); // Clear previous messages

    const endpoint = isLogin ? 'login' : 'signup';

    try {
      const res = await axios.post(`http://localhost:5001/api/auth/${endpoint}`, formData);

      if (isLogin) {
        // --- LOGIN LOGIC ---
        localStorage.setItem('token', res.data.token);
        setMessage({ text: "Login Successful! Welcome.", type: 'success' });
        // Aap yahan redirect bhi kar sakte hain kisi dashboard par
      } else {
        // --- SIGNUP LOGIC ---
        setMessage({ text: "Registered Successfully! Please Login.", type: 'success' });
        // Register hone ke baad wapis login form par le jayein
        setTimeout(() => {
          setIsLogin(true);
          setMessage({ text: 'Now Login with your credentials', type: 'success' });
        }, 2000);
      }
    } catch (err) {
      // --- ERROR HANDLING ---
      const errorMsg = err.response?.data?.message || "Something went wrong";
      setMessage({ text: errorMsg, type: 'error' });
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>{isLogin ? 'Login' : 'Create Account'}</h2>

        <form onSubmit={handleAuth} style={styles.form}>
          <div style={styles.inputGroup}>
            <label>Username</label>
            <input
              name="username"
              type="text"
              placeholder="Enter username"
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label>Password</label>
            <input
              name="password"
              type="password"
              placeholder="Enter password"
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          <button type="submit" style={styles.mainButton}>
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>

        {message.text && (
          <div style={{ ...styles.alert, color: message.type === 'error' ? '#721c24' : '#155724', backgroundColor: message.type === 'error' ? '#f8d7da' : '#d4edda' }}>
            {message.text}
          </div>
        )}

        <div style={styles.footer}>
          {isLogin ? (
            <p>Don't have an account? <span onClick={() => { setIsLogin(false); setMessage({ text: '', type: '' }) }} style={styles.toggleLink}>Register Here</span></p>
          ) : (
            <p>Already registered? <span onClick={() => { setIsLogin(true); setMessage({ text: '', type: '' }) }} style={styles.toggleLink}>Login Here</span></p>
          )}
        </div>
      </div>
    </div>
  );
}

// --- PROFESSIONAL STYLES ---
const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#f0f2f5',
    fontFamily: 'Arial, sans-serif'
  },
  card: {
    backgroundColor: '#fff',
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '400px',
    textAlign: 'center'
  },
  title: {
    marginBottom: '20px',
    color: '#333',
    fontSize: '24px'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    textAlign: 'left'
  },
  inputGroup: {
    marginBottom: '15px'
  },
  input: {
    width: '100%',
    padding: '12px',
    marginTop: '5px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    boxSizing: 'border-box',
    fontSize: '16px'
  },
  mainButton: {
    backgroundColor: '#007bff',
    color: 'white',
    padding: '12px',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '10px',
    transition: 'background 0.3s'
  },
  alert: {
    marginTop: '20px',
    padding: '10px',
    borderRadius: '4px',
    fontSize: '14px'
  },
  footer: {
    marginTop: '20px',
    fontSize: '14px',
    color: '#666'
  },
  toggleLink: {
    color: '#007bff',
    cursor: 'pointer',
    fontWeight: 'bold',
    textDecoration: 'underline'
  }
};

export default App;
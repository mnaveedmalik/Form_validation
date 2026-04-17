// import React, { useState } from 'react';
import React, { useState } from "react";

const AuthForm = ({ title, onAction, message }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onAction({ username, password });
    };

    return (
        <div style={styles.card}>
            <h2>{title}</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    style={styles.input}
                    required
                />
                <br />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={styles.input}
                    required
                />
                <br />
                <button type="submit" style={styles.button}>{title}</button>
            </form>
            {message && <p style={styles.message}>{message}</p>}
        </div>
    );
};

const styles = {
    card: { border: '1px solid #ccc', padding: '20px', borderRadius: '10px', width: '300px', margin: '20px auto', textAlign: 'center' },
    input: { margin: '10px 0', padding: '8px', width: '80%' },
    button: { padding: '10px 20px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px' },
    message: { color: 'red', marginTop: '10px' }
};

export default AuthForm;
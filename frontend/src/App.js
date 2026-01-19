import React, { useState } from 'react';
import './App.css';
import Login from './components/Login';
import Register from './components/Register';

function App() {
  const [currentView, setCurrentView] = useState('login');
  const [user, setUser] = useState(null);

  const handleLoginSuccess = (username) => {
    setUser(username);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const toggleView = () => {
    setCurrentView(currentView === 'login' ? 'register' : 'login');
  };

  if (user) {
    return (
      <div className="App">
        <div className="welcome-container">
          <h1>Welcome, {user}!</h1>
          <p>You have successfully logged in.</p>
          <button onClick={handleLogout} className="btn">Logout</button>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      {currentView === 'login' ? (
        <div>
          <Login onLoginSuccess={handleLoginSuccess} />
          <p className="toggle-text">
            Don't have an account? <button onClick={toggleView} className="link-btn">Register</button>
          </p>
        </div>
      ) : (
        <div>
          <Register onRegisterSuccess={handleLoginSuccess} />
          <p className="toggle-text">
            Already have an account? <button onClick={toggleView} className="link-btn">Login</button>
          </p>
        </div>
      )}
    </div>
  );
}

export default App;

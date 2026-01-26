import React, { useState } from 'react';
import { Layout, Button, Typography, Space } from 'antd';
import Login from './components/Login';
import Register from './components/Register';

const { Header, Content } = Layout;
const { Title, Text } = Typography;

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
      <Layout style={{ minHeight: '100vh' }}>
        <Header style={{ background: '#001529', textAlign: 'center', lineHeight: '64px' }}>
          <Title level={3} style={{ color: '#fff', margin: 0 }}>Authentication App</Title>
        </Header>
        <Content style={{ padding: '50px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <Space direction="vertical" size="large" style={{ textAlign: 'center' }}>
            <Title>Welcome, {user}!</Title>
            <Text type="secondary">You have successfully logged in.</Text>
            <Button type="primary" size="large" onClick={handleLogout}>Logout</Button>
          </Space>
        </Content>
      </Layout>
    );
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ background: '#001529', textAlign: 'center', lineHeight: '64px' }}>
        <Title level={3} style={{ color: '#fff', margin: 0 }}>Authentication App</Title>
      </Header>
      <Content style={{ padding: '50px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Space direction="vertical" size="middle">
          {currentView === 'login' ? (
            <>
              <Login onLoginSuccess={handleLoginSuccess} />
              <Space>
                <Text type="secondary">Don't have an account?</Text>
                <Button type="link" onClick={toggleView}>Register</Button>
              </Space>
            </>
          ) : (
            <>
              <Register onRegisterSuccess={handleLoginSuccess} />
              <Space>
                <Text type="secondary">Already have an account?</Text>
                <Button type="link" onClick={toggleView}>Login</Button>
              </Space>
            </>
          )}
        </Space>
      </Content>
    </Layout>
  );
}

export default App;

import React from "react";
import { Form, Input, Button, message, Card, Typography } from "antd";
import { useNavigate, Link } from "react-router-dom";

const { Title, Text } = Typography;

const Login = () => {
  const navigate = useNavigate();

  const onFinish = (values) => {
    // Show success alert
    message.success("Login Successful!");
    
    // Redirect to Home page after 1 second
    setTimeout(() => {
      navigate("/home");
    }, 1000);
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      <Card
        style={{
          width: 350,
          padding: "40px 30px",
          borderRadius: "12px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
        }}
      >
        <Title level={2} style={{ textAlign: "center", marginBottom: 30 }}>
          Login
        </Title>

        <Form name="login" layout="vertical" onFinish={onFinish}>
          <Form.Item
            label="Username"
            name="username"
            rules={[{ required: true, message: "Please enter your username!" }]}
          >
            <Input placeholder="Enter your username" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please enter your password!" }]}
          >
            <Input.Password placeholder="Enter your password" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block size="large">
              Login
            </Button>
          </Form.Item>
        </Form>

        <div style={{ textAlign: "center", marginTop: 15 }}>
          <Text type="secondary">
            Don't have an account?{" "}
            <Link to="/register" style={{ color: "#667eea", fontWeight: "bold" }}>
              Register Here
            </Link>
          </Text>
        </div>
      </Card>
    </div>
  );
};

export default Login;

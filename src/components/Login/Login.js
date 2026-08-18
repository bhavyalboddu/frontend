import { useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");

    try {
      const response = await fetch("/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error("Login failed");
      }

      const token = await response.text();
      const response2 = await fetch("/users/email/" + email, {
        method: "GET"});

      if (!response2.ok) {
        throw new Error("Failed to retrieve user");
      }
      const user = await response2.json();

      if (user) {
        localStorage.setItem("token", token);
        localStorage.setItem("email", email)
        localStorage.setItem("userId", user.id)
      }

      navigate("/transactiondashboard");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Login</h1>
        <p className="login-subtitle">Welcome back!</p>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Email address</Form.Label>
            <Form.Control name="email" type="email" placeholder="Enter email" required />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control name="password" type="password" placeholder="Password" required />
          </Form.Group>

          <Button className="login-button" variant="primary" type="submit">
            Login
          </Button>
        </Form>

        <a className="signup-link" href="/signup">Don't have an account? Sign Up</a>
      </div>
    </div>
  );
}

export default Login;
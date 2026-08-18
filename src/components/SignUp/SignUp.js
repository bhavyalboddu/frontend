import Login from "../Login/Login";
import { useNavigate } from 'react-router-dom';
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import "./SignUp.css";

function SignUp() {

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const first_name = formData.get('firstName');
        const last_name = formData.get('lastName');
        const email = formData.get('email');
        const password = formData.get('password');
        console.log('First Name:', first_name);
        console.log('Last Name:', last_name);
        console.log('Email:', email);
        console.log('Password:', password);

        const response = await fetch('/users/user', {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json'
            },
            body: JSON.stringify({ first_name, last_name, email, password })
        });

        if (!response.ok) {
            throw new Error('Server responded with status: blah')
        }

        navigate('/')

    };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Sign Up</h1>
        <p className="login-subtitle">Create your account!</p>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formBasicFirstName">
            <Form.Label>First Name</Form.Label>
            <Form.Control name="firstName" type="text" placeholder="Enter first name" required/>
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicLastName">
            <Form.Label>Last Name</Form.Label>
            <Form.Control name="lastName" type="text" placeholder="Enter last name" required/>
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Email address</Form.Label>
            <Form.Control name="email" type="email" placeholder="Enter email" required/>
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control name="password" type="password" placeholder="Enter password" required/>
          </Form.Group>

          <Button className="login-button" variant="primary" type="submit">Sign Up</Button>
        </Form>

        <a className="signup-link" href="/">
          Already have an account? Login
        </a>
      </div>
    </div>
  );
}

export default SignUp;
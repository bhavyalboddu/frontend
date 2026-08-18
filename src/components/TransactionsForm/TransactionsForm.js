import "./TransactionsForm.css"
import { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

function TransactionsForm() {

    const [options, setOptions] = useState([]);
    const userId = localStorage.getItem('userId')

    useEffect(() => {
        fetch('/categories/user/' + userId, {method: 'GET'})
        .then(response => {
            if (!response.ok) {
                throw new Error('Server error: ' + response.status)
            }
            return response.json();
        })
        .then(data => {
            setOptions(data);
            console.log(data);
        })
        .catch(error => {
            console.error("Database fetch failed: ", error);
        });
    }, []);

    const handleSubmit = async (e) => {       
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const name = formData.get('name');
        const amount = formData.get('amount');
        const date = formData.get('date');
        const status = formData.get('status');
        const category = formData.get('category');

        console.log('user id:', userId);
        console.log('name:', name);
        console.log('amount:', amount);
        console.log('date:', date);
        console.log('status:', status);
        console.log('category:', category);

        const response = await fetch('/transactions/transaction', {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json'
            },
            body: JSON.stringify({ userId, name, amount, date, status, category })
        });

        if (!response.ok) {
            throw new Error('Failed to add transaction')
        }
    };
    
  return (
    <div className="transaction-form-card">
      <div className="transaction-form-header">
        <h2>Add Transaction</h2>
        <p>Record a new transaction</p>
      </div>

      <Form onSubmit={handleSubmit} className="transaction-form">
        <Form.Group controlId="transactionName">
          <Form.Label>Name</Form.Label>
          <Form.Control name="name" type="text" placeholder="Transaction name" required />
        </Form.Group>

        <Form.Group controlId="transactionAmount">
          <Form.Label>Amount</Form.Label>
          <Form.Control name="amount" type="number" min="0.00" step="0.01" placeholder="0.00" required
          />
        </Form.Group>

        <Form.Group controlId="transactionDate">
          <Form.Label>Date</Form.Label>
          <Form.Control name="date" type="date" required />
        </Form.Group>

        <Form.Group controlId="transactionStatus">
          <Form.Label>Status</Form.Label>
          <Form.Select name="status">
            <option value="1">Confirmed</option>
            <option value="2">Not Confirmed</option>
          </Form.Select>
        </Form.Group>

        <Form.Group controlId="transactionCategory">
          <Form.Label>Category</Form.Label>
          <Form.Select name="category" required>
            {options.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </Form.Select>
        </Form.Group>
        <Button className="transaction-submit-button" variant="primary" type="submit" >
          Add Transaction
        </Button>
      </Form>
    </div>
  );
}

export default TransactionsForm;
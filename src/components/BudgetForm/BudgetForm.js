import { getTodaysDate } from "../../utils/dateRanges";
import { useState, useEffect } from "react";
import "./BudgetForm.css";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

function BudgetForm () {

const [options, setOptions] = useState([]);
const [interval, setInterval] = useState('weekly')
const userId = localStorage.getItem("userId");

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

    const handleDropdownChange = (e) => {
        setInterval(e.target.value);
    }

    const handleSubmit = async (e) => {       
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const category = formData.get('category');
        const budgetCap = formData.get('budgetCap');
        const anchorDate = formData.get('anchorDate');
        const startDate = formData.get('startDate');
        const endDate = formData.get('endDate');
        const intervalType = formData.get('intervalType');
        var isActive = false;

        const today = getTodaysDate();

        if ((intervalType == "weekly" || intervalType == "monthly") && (anchorDate < today)) {
            isActive = true;
        }
        else if ((intervalType == "custom") && (today > startDate && today < endDate)) {
            isActive = true;
        }

        console.log('user id:', userId);
        console.log('category:', category);
        console.log('amount:', budgetCap);
        console.log('anchor date:', anchorDate);
        console.log('start date:', startDate);
        console.log('end date:', endDate);
        console.log('interval type:', intervalType);
        console.log('is active:', isActive);

        const response = await fetch('/budgets/budget', {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json'
            },
            body: JSON.stringify({ userId, category, budgetCap, anchorDate, startDate, endDate, intervalType, isActive })
        });

        if (!response.ok) {
            throw new Error('Server responded with status: blah')
        }
    };

return (
  <div className="budget-form-card">
    <div className="budget-form-header">
      <h2>Create Budget</h2>
      <p>Set a spending limit for a category</p>
    </div>

    <Form onSubmit={handleSubmit} className="budget-form">
      <Form.Group controlId="budgetCategory">
        <Form.Label>Category</Form.Label>

        <Form.Select name="category" required>
          {options && options.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </Form.Select>
      </Form.Group>

      <Form.Group controlId="budgetCap">
        <Form.Label>Limit Amount</Form.Label>

        <Form.Control type="number" name="budgetCap" min="0.00" step="0.01" placeholder="0.00" required />
      </Form.Group>

      <Form.Group controlId="budgetInterval">
        <Form.Label>Period</Form.Label>

        <Form.Select name="intervalType" onChange={handleDropdownChange} required >
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
          <option value="custom">Custom</option>
        </Form.Select>
      </Form.Group>

      {(interval === "weekly" || interval === "monthly") && (
        <Form.Group controlId="anchorDate">
          <Form.Label>Anchor Date</Form.Label>

          <Form.Control type="date" name="anchorDate" required />
        </Form.Group>
      )}

      {interval === "custom" && (
        <>
          <Form.Group controlId="startDate">
            <Form.Label>Start Date</Form.Label>

            <Form.Control type="date" name="startDate" required />
          </Form.Group>

          <Form.Group controlId="endDate">
            <Form.Label>End Date</Form.Label>

            <Form.Control type="date" name="endDate" required />
          </Form.Group>
        </>
      )}

      <Button className="budget-submit-button" variant="primary" type="submit" >Save Budget</Button>
    </Form>
  </div>
);
}
export default BudgetForm;
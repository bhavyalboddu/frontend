import ListGroup from 'react-bootstrap/ListGroup';
import { useState, useEffect } from 'react';
import BudgetForm from '../BudgetForm/BudgetForm';
import "./BudgetExistingList.css"

function BudgetExistingList() {
    const [budgets, setBudgets] = useState(null);
    const userId = localStorage.getItem('userId')

    useEffect(() => {
        fetch('/budgets/user/' + userId + '/active/true', {method: 'GET'})
        .then(response => {
            if (!response.ok) {
                throw new Error('Server error: ' + response.status)
            }
            return response.json();
        })
        .then(data => {
            setBudgets(data);
            console.log(data);
        })
        .catch(error => {
            console.error("Database fetch failed: ", error);
        });
    }, [userId]);

    return (
        <>
        <BudgetForm />
      <ListGroup className="existing-budget-list">
        {budgets && budgets.map((item) => (
          <ListGroup.Item
            key={item.id}
            className="existing-budget-item"
          >
            <div className="existing-budget-info">
              <h5>{item.category.name}</h5>

              <span>{item.intervalType} budget</span>
            </div>

            <div className="existing-budget-details">
              <strong>
                ${Number(item.budgetCap).toFixed(2)}
              </strong>

              {item.intervalType === "custom" ? (<span>{item.startDate} → {item.endDate}</span>) : (<span>Starting {item.anchorDate}</span>)}
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>

      {budgets == null || budgets.length === 0 && (
        <p className="no-budgets-message">You currently have no active budgets.</p>
      )}
    </>
  );
}

export default BudgetExistingList;
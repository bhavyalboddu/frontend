import Card from 'react-bootstrap/Card';
import { getTodaysDate, getYearStart, getMonthStart, getWeekStart } from '../../utils/dateRanges';
import { useState, useEffect } from 'react';
import "./BudgetTotalItem.css";
import BudgetButtonGrid from '../BudgetButtonGrid/BudgetButtonGrid';

function BudgetTotalItem() {
    const [weekTotal, setWeekTotal] = useState([]);
    const [monthTotal, setMonthTotal] = useState([]);
    const [yearTotal, setYearTotal] = useState([]);
    const startMonth = getMonthStart();
    const startYear = getYearStart();
    const startWeek = getWeekStart();
    const today = getTodaysDate();
    const userId = localStorage.getItem('userId')

    useEffect(() => {
        fetch('/transactions/sum/' + userId + '?startDate=' + startWeek + '&endDate=' + today, {method: 'GET'})
        .then(response => {
            if (!response.ok) {
                throw new Error('Server error: ' + response.status)
            }
            return response.json();
        })
        .then(data => {
            setWeekTotal(data);
            console.log(data);
        })
        .catch(error => {
            console.error("Database fetch failed: ", error);
        });
    }, []);

    useEffect(() => {
        fetch('/transactions/sum/' + userId + '?startDate=' + startMonth + '&endDate=' + today, {method: 'GET'})
        .then(response => {
            if (!response.ok) {
                throw new Error('Server error: ' + response.status)
            }
            return response.json();
        })
        .then(data => {
            setMonthTotal(data);
            console.log(data);
        })
        .catch(error => {
            console.error("Database fetch failed: ", error);
        });
    }, []);

    useEffect(() => {
        fetch('/transactions/sum/' + userId + '?startDate=' + startYear + '&endDate=' + today, {method: 'GET'})
        .then(response => {
            if (!response.ok) {
                throw new Error('Server error: ' + response.status)
            }
            return response.json();
        })
        .then(data => {
            setYearTotal(data);
            console.log(data);
        })
        .catch(error => {
            console.error("Database fetch failed: ", error);
        });
    }, []);

    return (
      <>
      <h1>My Budget Tracker</h1>
      <div className="spending-summary">
        <Card className="spending-card">
          <Card.Body>
            <Card.Text className="spending-label">Spent This Week</Card.Text>
            <Card.Title className="spending-amount">${Number(weekTotal).toFixed(2)}</Card.Title>
          </Card.Body>
        </Card>

        <Card className="spending-card">
          <Card.Body>
            <Card.Text className="spending-label">Spent This Month</Card.Text>

            <Card.Title className="spending-amount">${Number(monthTotal).toFixed(2)}</Card.Title>
          </Card.Body>
        </Card>

        <Card className="spending-card">
          <Card.Body>
            <Card.Text className="spending-label">Spent This Year</Card.Text>

            <Card.Title className="spending-amount">${Number(yearTotal).toFixed(2)}</Card.Title>
          </Card.Body>
        </Card>
      </div>
      <BudgetButtonGrid />
      </>
    );
}

export default BudgetTotalItem;
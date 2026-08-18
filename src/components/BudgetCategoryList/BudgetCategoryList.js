import { useState, useEffect } from "react";
import ListGroup from 'react-bootstrap/ListGroup';
import { getTodaysDate } from "../../utils/dateRanges";
import { getMonthlyBoundsFromAnchor, getWeeklyBoundsFromAnchor } from "../../utils/dateBoundsFromAnchor";
import "./BudgetCategoryList.css";

function BudgetCategoryList(type) {
    const [budgets, setBudgets] = useState(null); 
    const [transactions, setTransactions] = useState(null); 
    const [amounts, setAmounts] = useState({});
    const intervalType = type.type;
    console.log(intervalType);
    const userId = localStorage.getItem("userId");

    useEffect(() => {
        fetch('/budgets/user/' + userId + '/active?intervalType=' + intervalType + '&isActive=true', {method: 'GET'})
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
    }, [intervalType]);

    const getAmount = (budget) => {
        let start = '';
        let end = '';
        if (budget.intervalType === 'custom') {
            start = budget.startDate;
            end = budget.endDate;
        }
        else if (budget.intervalType === 'monthly') {
            const bounds = getMonthlyBoundsFromAnchor(budget.anchorDate);
            start = bounds.start;
            end = bounds.end;
        }
        else {
            const bounds = getWeeklyBoundsFromAnchor(budget.anchorDate);
            start = bounds.start;
            end = bounds.end;
        }
        return fetch('/sum/user/' + userId + '/category/' + budget.category.id + '?startDate=' + start + '&endDate=' + end, {method: 'GET'})
            .then(response => {
                if (!response.ok) {
                    throw new Error('Server error: ' + response.status)
                }
                return response.json();
            })
            .then(data => {
                console.log(data);
                return data.sum;
            })
            .catch(error => {
                console.error("Database fetch failed: ", error);
        });
    };

    return (
    <div className="budget-list-container">
        <ListGroup className="budget-list">
        {budgets &&
            budgets.map((item) => {
            const amount = getAmount(item) || 0;

            return (
                <ListGroup.Item
                key={item.id}
                className="budget-list-item"
                >
                <div className="budget-item">

                    <div className="budget-info">
                    <h6 className="budget-title">{item.category.name}</h6>

                    <span className="budget-subtitle">{item.intervalType} · until {item.endDate}</span>
                    </div>

                    <div className="budget-details">
                    <span className="budget-value">${Number(amount).toFixed(2)}
                    <span className="budget-cap">{" "} / ${Number(item.budgetCap).toFixed(2)}</span>
                    </span>

                    <div className="budget-progress">
                        <div
                        className="budget-progress-bar"
                        style={{
                            width: `${Math.min((amount / item.budgetCap) * 100, 100 )}%`,
                        }}
                        ></div>
                    </div>
                    </div>

                </div>
                </ListGroup.Item>
            );
            })}
        </ListGroup>
    </div>
    );
}

export default BudgetCategoryList;
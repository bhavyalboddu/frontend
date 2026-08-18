import Button from 'react-bootstrap/Button';
import BudgetCategoryList from '../BudgetCategoryList/BudgetCategoryList';
import { useState } from 'react';

function BudgetButtonGrid() {
    const [budgetType, setBudgetType] = useState('weekly'); 

    const handleWeekly = () => {
        setBudgetType('weekly');
    }

    const handleMonthly = () => {
        setBudgetType('monthly');
    }

    const handleCustom = () => {
        setBudgetType('custom');
    }

    return (
        <div className="budget-container">
        <div className="budget-header">
            <p>Select a budgeting period</p>
        </div>

        <div className="budget-button-group">
            <Button
            className={budgetType === "weekly" ? "active-budget-button" : ""}
            variant={budgetType === "weekly" ? "primary" : "outline-secondary"}
            onClick={() => setBudgetType("weekly")}
            >
            Weekly
            </Button>

            <Button
            className={budgetType === "monthly" ? "active-budget-button" : ""}
            variant={budgetType === "monthly" ? "primary" : "outline-secondary"}
            onClick={() => setBudgetType("monthly")}
            >
            Monthly
            </Button>

            <Button
            className={budgetType === "custom" ? "active-budget-button" : ""}
            variant={budgetType === "custom" ? "primary" : "outline-secondary"}
            onClick={() => setBudgetType("custom")}
            >
            Custom
            </Button>
        </div>

        <div className="budget-list-container">
            <BudgetCategoryList type={budgetType} />
        </div>
    </div>
  );
}

export default BudgetButtonGrid;
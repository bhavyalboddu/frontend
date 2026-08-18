import { useState, useEffect } from "react";
import "./Transactions.css";
import TransactionsForm from "../TransactionsForm/TransactionsForm";

function Transactions() {
    const [transactions, setTransactions] = useState([]);
    const userId = localStorage.getItem('userId');

    useEffect(() => {
        fetch('/transactions/user/' + userId, {method: 'GET'})
        .then(response => {
            if (!response.ok) {
                throw new Error('Server error: ' + response.status)
            }
            return response.json();
        })
        .then(data => {
            setTransactions(data);
            console.log(data);
        })
        .catch(error => {
            console.error("Database fetch failed: ", error);
        });
    }, []);

    return (
        <>
    <TransactionsForm />
    <div className="transactions-card">
        <div className="transactions-header">
        <h2>Transactions</h2>
        <p>Your recent transactions</p>
        </div>

        <div className="table-responsive">
        <table className="transactions-table">
            <thead>
            <tr>
                <th>Name</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
                <th>Category</th>
            </tr>
            </thead>

            <tbody>
            {transactions.map((transaction) => (
                <tr key={transaction.id}>
                <td className="transaction-name">
                    {transaction.name}
                </td>

                <td className="transaction-amount">
                    ${Number(transaction.amount).toFixed(2)}
                </td>

                <td>
                    {transaction.date}
                </td>

                <td>
                    <span
                    className={
                        transaction.status === 1
                        ? "status-badge confirmed"
                        : "status-badge pending"
                    }
                    >
                    {transaction.status === 1
                        ? "Confirmed"
                        : "Not Confirmed"}
                    </span>
                </td>

                <td>
                    {transaction.category.name}
                </td>
                </tr>
            ))}
            </tbody>
        </table>
        </div>
    </div>
    </>
    );
}

export default Transactions;
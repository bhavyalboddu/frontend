import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Login from './components/Login/Login';
import SignUp from './components/SignUp/SignUp';
import Transactions from './components/Transactions/Transactions'
import Categories from './components/Categories/Categories';
import BudgetTotalItem from './components/BudgetTotalItem/BudgetTotalItem';
import BudgetButtonGrid from './components/BudgetButtonGrid/BudgetButtonGrid';
import BudgetForm from './components/BudgetForm/BudgetForm';
import BudgetExistingList from './components/BudgetExistingList/BudgetExistingList';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/transactiondashboard" element={<Transactions />} />
        <Route path="/budgetdashboard" element={<BudgetExistingList />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/budgettotals" element={<BudgetTotalItem />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

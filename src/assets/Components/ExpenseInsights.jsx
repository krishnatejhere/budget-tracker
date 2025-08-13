import React, { useContext } from 'react';
import { ExpenseContext } from './ExpenseContext';
import '../styles/ExpenseInsights.css';

const ExpenseInsights = () => {
  const { expenseData } = useContext(ExpenseContext);
  const { metadata, detailedExpenses, selectedCategory } = expenseData;

  // ✅ Always fallback to "All Categories" if not set
  const effectiveCategory = selectedCategory || 'All Categories';

  // ✅ Apply filtering based on effective category
  const filteredExpenses = effectiveCategory === 'All Categories'
    ? detailedExpenses.slice(1)
    : detailedExpenses.slice(1).filter(item => item.category === effectiveCategory);

  const validCosts = filteredExpenses
    .map(item => parseFloat(item.cost))
    .filter(cost => !isNaN(cost));

  const total = validCosts.reduce((sum, cost) => sum + cost, 0);
  const count = validCosts.length;
  const average = count > 0 ? (total / count).toFixed(2) : 0;
  const max = count > 0 ? Math.max(...validCosts) : 0;
  const min = count > 0 ? Math.min(...validCosts) : 0;
  const income = metadata?.income;

  return (
    <div className="insight-container">
      <div className="insight-grid">
        <div className="insight-item"><strong>Total:</strong> ₹{total.toFixed(2)}</div>
        <div className="insight-item"><strong>Average:</strong> ₹{average}</div>
        <div className="insight-item"><strong>Highest:</strong> ₹{max}</div>
        <div className="insight-item"><strong>Lowest:</strong> ₹{min}</div>
        <div className="insight-item"><strong>Transactions:</strong> {count}</div>
        <div className="insight-item"><strong>Income:</strong> ₹{income}</div>
      </div>
    </div>
  );
};

export default ExpenseInsights;

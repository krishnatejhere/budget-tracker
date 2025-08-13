import { useContext } from 'react';
import { ExpenseContext } from './ExpenseContext';
import ExpenseTab from './ExpenseTab';
import '../styles/ExpenseBar.css';

const ExpenseBar = () => {
    const { expenseData } = useContext(ExpenseContext);
    const { detailedExpenses, selectedCategory } = expenseData;

    // ✅ Always use fallback to "All Categories" if not set
    const effectiveCategory = selectedCategory || 'All Categories';

    // ✅ Filter and sort using effectiveCategory
    const sortedExpenses = detailedExpenses
        .slice(1)
        .filter(item => 
            effectiveCategory === 'All Categories' || item.category === effectiveCategory
        )
        .sort((a, b) => b.cost - a.cost);

    return (
        <div className="expense-container">
            <div className="expense-bar">
                {sortedExpenses
                    .filter(item => item.name && !isNaN(Number(item.cost)))
                    .map((item, index) => (
                        <div className="expense-item" key={index}>
                            <ExpenseTab
                                name={item.name}
                                cost={Number(item.cost)}
                                category={item.category}
                            />
                        </div>
                    ))}
            </div>
        </div>
    );
};

export default ExpenseBar;

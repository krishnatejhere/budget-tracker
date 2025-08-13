import React, { createContext, useState } from 'react';

export const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {
    const [expenseData, setExpenseData] = useState({
        metadata: { month: '', year: '', income: 0 },
        summary: {
            actual: {},
            estimated: {}
        },
        detailedExpenses: [],
        selectedCategory: 'All Categories', // ✅ Add this
    });

    // ✅ Add this function to update only the selected category
    const setSelectedCategoryInContext = (category) => {
        setExpenseData(prev => ({
            ...prev,
            selectedCategory: category
        }));
    };

    return (
        <ExpenseContext.Provider value={{ expenseData, setExpenseData, setSelectedCategoryInContext }}>
            {children}
        </ExpenseContext.Provider>
    );
};

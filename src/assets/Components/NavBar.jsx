import React, { useContext } from 'react';
import { ExpenseContext } from './ExpenseContext';
import '../styles/NavBar.css';
import BtLogo from '../Picture/BT-Logo.png';

const NavBar = () => {
    const { expenseData, setSelectedCategoryInContext, setExpenseData } = useContext(ExpenseContext);
    const { metadata, detailedExpenses, selectedCategory } = expenseData;

    // Always include "All Categories" first
    const categories = React.useMemo(() => {
        const unique = new Set(detailedExpenses.slice(1).map(item => item.category));
        return ['All Categories', ...unique];
    }, [detailedExpenses]);

    // Force a default fallback if selectedCategory is empty
    const effectiveCategory = selectedCategory || 'All Categories';

    // Handle category change
    const handleCategoryChange = (e) => {
        setSelectedCategoryInContext(e.target.value);
    };

    // Format month and year for display
    const displayMonth = metadata?.month
        ? metadata.month.charAt(0).toUpperCase() + metadata.month.slice(1, 3).toLowerCase()
        : 'MMM';
    const displayYear = metadata?.year ? metadata.year.slice(-2) : 'YY';

    // Clear all data and reset category
    const handleClear = () => {
        setExpenseData({
            metadata: { month: '', year: '', income: 0 },
            summary: { actual: {}, estimated: {} },
            detailedExpenses: [],
            selectedCategory: 'All Categories',
        });
    };

    // Placeholder for Planner functionality
    const handlePlanner = () => {
        console.log('Planner button clicked');
    };

    return (
        <nav className="navbar-container">
            <div className="navbar-logo">
                <img id="logo" alt="logo" src={BtLogo} />
            </div>

            <div className="navbar-links">
                <button className="navbar-button" onClick={handleClear}>Clear</button>
                <button className="navbar-button" onClick={handlePlanner}>Planner</button>

                <select
                    className="navbar-selector"
                    value={effectiveCategory}
                    onChange={handleCategoryChange}
                >
                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>
            </div>

            <div className="navbar-month-year">
                <label id="month">{displayMonth}</label>
                <label id="year">{displayYear}</label>
            </div>
        </nav>
    );
};

export default NavBar;

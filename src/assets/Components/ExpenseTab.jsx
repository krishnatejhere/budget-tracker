import '../styles/ExpenseTab.css'

const ExpenseTab = ({ name, cost, category }) => {
    return (
        <div className="expense-tab">
            <div className="ind" style={{ backgroundColor: getColor(category) }}></div>
            <label id="expense-name">{name}</label>
            <label id="cost">₹{cost}</label>
        </div>
    );
};

// Optional: Function to return category colors
const getColor = (category) => {
    const colorMap = {
        Food: '#FF7043',
        Travel: '#29B6F6',
        Rent: '#8E24AA',
        Purchase: '#43A047',
        Transfer: '#6B352A',
        Savings: '#FFD54F',
        Utilities: '#4DB6AC',
        Health: '#BA68C8',
        Others: '#9E9E9E'
    };
    return colorMap[category] || '#9e9e9e'; // default fallback gray
};


export default ExpenseTab;

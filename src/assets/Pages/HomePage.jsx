import React from 'react';
import Navbar from "../Components/NavBar";
import ExpenseBar from '../Components/ExpenseBar';
import ExpenseInsights from '../Components/ExpenseInsights';
import PieChart from "../Components/PieChartCon";
import '../styles/HomePage.css'; // Ensure this path is correct

const HomePage = () => {

    

    return (
        <div className="app">
            {/* Navbar is a top-level component, no need for an extra 'header' div around it */}
            <Navbar />
            <div className='main-content-wrapper'> {/* New wrapper for main content */}
                <div className='left-section'>
                    <div className='exp-sec'>
                        <ExpenseBar />
                    </div>
                </div>
                <div className='right-section'>
                    <div className='info-sec'>
                        <ExpenseInsights />
                    </div>
                    <div className='pie-sec'>
                        <PieChart />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;

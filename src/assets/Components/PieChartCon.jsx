import React, { useContext, useState, useRef } from 'react';
import {
  PieChart,
  Pie,
  Sector,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { ExpenseContext } from './ExpenseContext';
import '../styles/PieChart.css';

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

// New component to display the category, amount, and percentage
const HoverLabel = ({ data, totalValue }) => {
  if (!data) return null;
  const percentage = ((data.value / totalValue) * 100).toFixed(1);

  return (
    <div className="hover-label-container">
      <p className="hover-label-category">{data.name}</p>
      <p className="hover-label-amount">₹{data.value}</p>
      <p className="hover-label-percentage">({percentage}%)</p>
    </div>
  );
};


// Active slice with drop shadow and transition
const renderActiveShape = (props) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props;
  return (
    <g className="sector-hover">
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
    </g>
  );
};


const PieChartCon = () => {
  const { expenseData } = useContext(ExpenseContext);
  const raw = expenseData?.summary?.actual || {};
  const [activeIndex, setActiveIndex] = useState(null);

  const chartData = Object.entries(raw)
    .filter(([key, value]) => key.trim().toLowerCase() !== 'total' && value > 0)
    .map(([key, value]) => ({ name: key.trim(), value }));
  const timeoutRef = useRef(null);

  const onPieEnter = (_, index) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setActiveIndex(index);
  };

  const onPieLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveIndex(null);
      timeoutRef.current = null;
    }, 1000);
  };


  const totalValue = chartData.reduce((sum, entry) => sum + entry.value, 0);
  const activeData = activeIndex !== null ? chartData[activeIndex] : null;

  return (
    // The parent div needs position: relative for the absolute label
    <div className="pie-chart-container">
      
      {/* Place the label as a sibling to the chart container */}
      {activeData && <HoverLabel data={activeData} totalValue={totalValue} />}
      
      <ResponsiveContainer width="88%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={80}
            outerRadius={120}
            labelLine={false}
            stroke="none"
            activeIndex={activeIndex}
            activeShape={renderActiveShape}
            onMouseEnter={onPieEnter}
            onMouseLeave={onPieLeave}
          >
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colorMap[entry.name] || colorMap.Others}
              />
            ))}
          </Pie>

          <Legend
            verticalAlign="middle"
            align="right"
            layout="vertical"
            iconType="circle"
            formatter={(value) => <span className="legend-label">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PieChartCon;
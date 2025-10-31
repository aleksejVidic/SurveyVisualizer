import React from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Pie, PieChart, Cell, Legend } from "recharts";


const getRandomColor = () => {
  const hue = Math.floor(Math.random() * 360);
  return `hsl(${hue}, 70%, 60%)`; // pastel-like color
};

const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, value }) => {
  const RADIAN = Math.PI / 180;
  // Calculate radius for label position (halfway between inner and outer radius)
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  
  // Calculate position using trigonometry
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text 
      x={x} 
      y={y} 
      fill="white" 
      textAnchor="middle" 
      dominantBaseline="central"
    >
      {value}
    </text>
  );
};

// Example
export default function Visualizer({ activeData, pieVisualization }) {

  const COLORS = [
  '#FF6B6B', // coral red
  '#4ECDC4', // turquoise
  '#45B7D1', // sky blue
  '#96CEB4', // sage
  '#b69308ff', // cream
  '#D4A5A5', // dusty rose
  '#9B59B6', // purple
  '#3498DB', // blue
  '#E67E22', // orange
  '#2ECC71', // emerald
  '#E74C3C', // red
  '#F1C40F', // yellow
  '#1ABC9C', // cyan
  '#34495E', // navy
  '#7F8C8D', // gray
  '#8E44AD', // violet
  '#C0392B', // dark red
  '#16A085', // green
  '#D35400', // burnt orange
  '#2C3E50', // dark blue
  '#7D3C98', // dark purple
  '#27AE60'  // forest green
];

  if (activeData.length === 0 || activeData.every(item => item.value === 0)) {
    console.log("No data to display.");
    return <div style={{ textAlign: 'center', marginTop: '50px', fontSize: "3REM" }}>No data to display.</div>;
  }
  return (
    <ResponsiveContainer width="95%" height={700}>
     {pieVisualization === false ? (
        <BarChart
            width={1600}
            height={500}
            data={activeData}
            margin={{ top: 20, right: 30, left: 40, bottom: 20 }}
            >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" interval={0} angle={-90} textAnchor="end" height={300} dx={-7} dy={10} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#8884d8" isAnimationActive={true}
              animationBegin={100}       // delay before animation starts (ms)
              animationDuration={1000}   // how long it lasts (ms)
              animationEasing="ease-out"  // easing function 
            />
        </BarChart>) : (
        <PieChart>
          <Pie
            data={activeData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={300}
            fill="#8884d8"
            label
            isAnimationActive={true}
            animationBegin={-100}       // delay before animation starts (ms)
            animationDuration={1000}   // how long it lasts (ms)
            animationEasing="ease-out"  // easing function
          >
            {activeData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend layout="vertical" align="right" verticalAlign="middle"
            wrapperStyle={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              padding: '10px'
            }}/>
        </PieChart>)}
    </ResponsiveContainer>
  )
}

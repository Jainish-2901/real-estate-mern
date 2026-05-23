import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// This is required for Chart.js v3+
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// --- UPDATED: Add 'newListingsData' to the props with a default empty array ---
const ChartComponent = ({ 
    bookingsData = [], 
    messagesData = [], 
    propertiesData = [], 
    newListingsData = [], 
    period 
}) => {
  // Generate labels for the last 1/7/31/365 days
  const generateLabels = () => {
    const labels = [];
    let days;
    switch(period) {
        case 'day': days = 1; break;
        case 'month': days = 31; break; // Set to 31 days as requested
        case 'year': days = 365; break;
        case 'week':
        default: days = 7; break;
    }
    for (let i = 0; i < days; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      labels.unshift(date.toISOString().split('T')[0]); // format as YYYY-MM-DD
    }
    return labels;
  };
  
  const labels = generateLabels();

  // Map backend data to chart data, filling in zeros for dates with no activity
  const mapDataToLabels = (data) => {
    // This function is now safe because props default to an empty array
    const dataMap = new Map((data || []).map(item => [item._id, item.count]));
    return labels.map(label => dataMap.get(label) || 0);
  };
  
  const data = {
    labels,
    datasets: [
      {
        label: 'Bookings',
        data: mapDataToLabels(bookingsData),
        borderColor: 'rgb(54, 162, 235)',
        backgroundColor: 'rgba(54, 162, 235, 0.5)',
      },
      {
        label: 'Messages',
        data: mapDataToLabels(messagesData),
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
      },
      {
        label: 'Properties Added',
        data: mapDataToLabels(propertiesData),
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.5)',
      },
      // --- UPDATED: Add the new dataset for New Listings ---
      {
        label: 'Marked as New',
        data: mapDataToLabels(newListingsData),
        borderColor: 'rgb(255, 159, 64)', // Orange color
        backgroundColor: 'rgba(255, 159, 64, 0.5)',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false, // This is crucial! It allows the chart to have a different aspect ratio than its default, letting it fill a non-square container.
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Recent Activity' },
    },
    scales: {
        y: {
            beginAtZero: true,
            ticks: { 
                  stepSize: 1,
                  precision: 0 // Another way to ensure whole numbers
              } // Ensure y-axis only shows whole numbers
        }
    }
  };

  return <Line options={options} data={data} />;
};

export default ChartComponent;
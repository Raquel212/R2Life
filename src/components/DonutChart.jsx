const DonutChart = ({ percentage, color }) => {
  const radius = 15.9155;
  const strokeDasharray = `${percentage} ${100 - percentage}`;
  
  return (
    <svg viewBox="0 0 36 36" style={{ width: '180px', height: '180px' }}>
      <path
        d={`M18 2.0845 a ${radius} ${radius} 0 0 1 0 ${radius * 2} a ${radius} ${radius} 0 0 1 0 -${radius * 2}`}
        fill="none"
        stroke="var(--border)"
        strokeWidth="3.5"
      />
      <path
        d={`M18 2.0845 a ${radius} ${radius} 0 0 1 0 ${radius * 2} a ${radius} ${radius} 0 0 1 0 -${radius * 2}`}
        fill="none"
        stroke={color}
        strokeWidth="3.5"
        strokeDasharray={strokeDasharray}
        style={{ transition: 'stroke-dasharray 1s ease-out' }}
      />
      <text x="18" y="21" fill="var(--text-color)" fontSize="9" textAnchor="middle" fontWeight="bold">
        {percentage}%
      </text>
    </svg>
  );
};

export default DonutChart;

import React from 'react';
import { RiskLevel } from '../../types';

interface BadgeProps {
  level: RiskLevel;
}

const Badge: React.FC<BadgeProps> = ({ level }) => {
  const colors = {
    [RiskLevel.High]: 'bg-red-100 text-red-800 border-red-200',
    [RiskLevel.Moderate]: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    [RiskLevel.OK]: 'bg-green-100 text-green-800 border-green-200',
  };

  return (
    <span
      className={`px-2.5 py-0.5 text-xs font-semibold rounded-full border ${colors[level]}`}
    >
      {level}
    </span>
  );
};

export default Badge;

import React from 'react';
import Card from './Card';

const StatCard = ({ icon, value, unit, label, trend, accent = 'primary' }) => {
  const valueColor = accent === 'primary' ? '#ffb787' : '#4de082';
  const trendPositive = trend && !trend.startsWith('-');

  return (
    <Card className="p-6 flex flex-col gap-3 hover:-translate-y-1 transition-transform duration-200 cursor-default">
      <div className="flex items-center justify-between">
        <span className="text-2xl" role="img" aria-label={label}>{icon}</span>
        {trend && (
          <span
            className="text-xs font-semibold font-body px-2 py-0.5 rounded-app-full"
            style={
              trendPositive
                ? { background: 'rgba(77,224,130,0.12)', color: '#4de082' }
                : { background: 'rgba(255,180,171,0.12)', color: '#ffb4ab' }
            }
          >
            {trend}
          </span>
        )}
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className="font-display font-bold text-4xl" style={{ color: valueColor }}>{value}</span>
        <span className="text-on-surface-variant text-sm font-body">{unit}</span>
      </div>
      <p className="text-on-surface-variant text-sm font-body">{label}</p>
    </Card>
  );
};

export default StatCard;

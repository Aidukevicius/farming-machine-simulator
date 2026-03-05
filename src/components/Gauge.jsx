import './Gauge.css';

export function Gauge({ value, max, label, unit, variant = 'default', decimals = 0 }) {
  const percentage = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  const rotation = (percentage / 100) * 180 - 90;
  const displayValue = decimals > 0 ? Number(value).toFixed(decimals) : Math.round(value);

  return (
    <div className={`gauge gauge--${variant}`}>
      <div className="gauge__arc">
        <div
          className="gauge__fill"
          style={{ transform: `translateX(-50%) rotate(${rotation}deg)` }}
        />
      </div>
      <div className="gauge__value">
        <span className="gauge__number">{displayValue}</span>
        {unit && <span className="gauge__unit">{unit}</span>}
      </div>
      <div className="gauge__label">{label}</div>
    </div>
  );
}

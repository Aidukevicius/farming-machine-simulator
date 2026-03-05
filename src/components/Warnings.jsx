import './Warnings.css';

export function Warnings({ machine }) {
  const warnings = [];

  if (machine.tankLevel <= 30) {
    warnings.push({
      id: 'tank',
      type: machine.tankLevel <= 15 ? 'error' : 'warning',
      message: machine.tankLevel <= 15 ? 'Tank critically low — refill required!' : 'Low tank level',
      detail: `${Math.round(machine.tankLevel)}% remaining`,
    });
  }

  if (machine.sensorError) {
    warnings.push({
      id: 'sensor',
      type: 'error',
      message: 'Sensor error detected',
      detail: 'Check flow sensors',
    });
  }

  if (!machine.gpsConnected) {
    warnings.push({
      id: 'gps',
      type: 'warning',
      message: 'GPS signal lost',
      detail: 'Section control may be inaccurate',
    });
  }

  if (machine.isSpreading && machine.tankLevel <= 50 && machine.tankLevel > 30) {
    warnings.push({
      id: 'tank-ok',
      type: 'info',
      message: 'Tank level decreasing',
      detail: `${Math.round(machine.tankLevel)}% — consider refill soon`,
    });
  }

  if (warnings.length === 0) {
    return (
      <section className="warnings warnings--clear">
        <span className="warnings__ok">✓ All systems nominal</span>
      </section>
    );
  }

  return (
    <section className="warnings">
      <h2 className="warnings__title">Warnings & Alerts</h2>
      <ul className="warnings__list">
        {warnings.map((w) => (
          <li key={w.id} className={`warnings__item warnings__item--${w.type}`}>
            <span className="warnings__icon">{w.type === 'error' ? '!' : w.type === 'warning' ? '⚠' : 'ℹ'}</span>
            <div className="warnings__content">
              <span className="warnings__message">{w.message}</span>
              {w.detail && <span className="warnings__detail">{w.detail}</span>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

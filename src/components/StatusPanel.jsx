import { Gauge } from './Gauge';
import './StatusPanel.css';

export function StatusPanel({ machine, machineTypeConfig }) {
  const tankVariant =
    machine.tankLevel <= 15 ? 'danger' : machine.tankLevel <= 30 ? 'warning' : 'default';

  const unit = machineTypeConfig?.unit || 'kg/ha';
  const rateMax = machineTypeConfig?.rateMax || 400;

  const tankLiters = Math.round((machine.tankLevel / 100) * machine.tankCapacity);

  let estimatedHaRemaining = 0;
  let estimatedTimeRemaining = '—';
  const sections = machine.sections || { left: true, center: true, right: true };
  if (machine.isSpreading && machine.speed > 0 && machine.tankLevel > 0) {
    const litersRemaining = (machine.tankLevel / 100) * machine.tankCapacity;
    const kgPerHa = machine.applicationRate * (Object.values(sections).filter(Boolean).length / 3);
    const litersPerHa = kgPerHa * 0.9;
    estimatedHaRemaining = litersPerHa > 0 ? litersRemaining / litersPerHa : 0;
    const haPerSecond = (machine.speed / 3.6) * (machine.swathWidth / 10000);
    const secondsRemaining = haPerSecond > 0 ? estimatedHaRemaining / haPerSecond : 0;
    const m = Math.floor(secondsRemaining / 60);
    estimatedTimeRemaining = m > 0 ? `~${m} min` : '—';
  }

  return (
    <section className="status-panel">
      <div className="status-panel__header">
        <h2 className="status-panel__title">Machine Status</h2>
        <div className={`status-panel__connection ${machine.isSpreading ? 'active' : ''}`}>
          <span className="status-panel__connection-dot" />
          {machine.isSpreading ? 'Spreading' : 'Idle'}
        </div>
      </div>

      <div className="status-panel__gauges">
        <Gauge value={machine.speed} max={10} label="Speed" unit="km/h" decimals={1} />
        <Gauge value={machine.applicationRate} max={rateMax} label="Rate" unit={unit} />
        <Gauge value={machine.tankLevel} max={100} label="Tank" unit="%" variant={tankVariant} />
        <Gauge value={machine.fanRpm} max={550} label="Fan RPM" unit="rpm" />
      </div>

      <div className="status-panel__target-actual">
        <span className="status-panel__ta-label">Target</span>
        <span className="status-panel__ta-value">{machine.targetRate || machine.applicationRate} {unit}</span>
        <span className="status-panel__ta-label">Actual</span>
        <span className="status-panel__ta-value">{machine.applicationRate} {unit}</span>
      </div>

      <div className="status-panel__readouts">
        <div className="status-panel__readout">
          <span className="status-panel__readout-value">{machine.areaCovered.toFixed(2)}</span>
          <span className="status-panel__readout-label">Area (ha)</span>
        </div>
        <div className="status-panel__readout">
          <span className="status-panel__readout-value">{Math.round(machine.totalApplied)}</span>
          <span className="status-panel__readout-label">Applied</span>
        </div>
        <div className="status-panel__readout">
          <span className="status-panel__readout-value">{formatWorkTime(machine.workTime)}</span>
          <span className="status-panel__readout-label">Work Time</span>
        </div>
        <div className="status-panel__readout">
          <span className="status-panel__readout-value">{tankLiters}</span>
          <span className="status-panel__readout-label">Tank (L)</span>
        </div>
        <div className="status-panel__readout">
          <span className="status-panel__readout-value">{estimatedTimeRemaining}</span>
          <span className="status-panel__readout-label">Est. remain</span>
        </div>
      </div>

      <div className="status-panel__footer">
        <div className={`status-panel__gps ${machine.gpsConnected ? 'connected' : 'disconnected'}`}>
          <span className="status-panel__gps-indicator" />
          GPS {machine.gpsConnected ? 'Connected' : 'Lost'}
        </div>
        <span className="status-panel__swath">{machine.swathWidth}m swath</span>
      </div>
    </section>
  );
}

function formatWorkTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

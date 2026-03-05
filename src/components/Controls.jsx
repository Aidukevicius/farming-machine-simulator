import { SectionControl } from './SectionControl';
import './Controls.css';

export function Controls({
  machine,
  machineTypeConfig,
  onIncreaseRate,
  onDecreaseRate,
  onSetRate,
  onToggleSpreading,
  onToggleAutoMode,
  onSwathChange,
  onToggleSection,
}) {
  const rateMin = machineTypeConfig?.rateMin || 50;
  const rateMax = machineTypeConfig?.rateMax || 400;
  const unit = machineTypeConfig?.unit || 'kg/ha';

  const presets = [];
  const step = Math.round((rateMax - rateMin) / 5);
  for (let r = rateMin; r <= rateMax; r += step) {
    presets.push(r);
  }
  if (presets.length > 5) presets.length = 5;

  return (
    <section className="controls">
      <h2 className="controls__title">Controls</h2>

      <div className="controls__block">
        <SectionControl machine={machine} onToggleSection={onToggleSection} />
      </div>

      <div className="controls__block">
        <span className="controls__label">Application Rate ({unit})</span>
        <div className="controls__rate-row">
          <button
            className="controls__btn controls__btn--icon"
            onClick={onDecreaseRate}
            disabled={machine.applicationRate <= rateMin}
            aria-label="Decrease application rate"
          >
            −
          </button>
          <div className="controls__rate-display">
            <span className="controls__rate-value">{machine.applicationRate}</span>
            <span className="controls__rate-unit">{unit}</span>
          </div>
          <button
            className="controls__btn controls__btn--icon"
            onClick={onIncreaseRate}
            disabled={machine.applicationRate >= rateMax}
            aria-label="Increase application rate"
          >
            +
          </button>
        </div>
        {presets.length > 0 && (
          <div className="controls__presets">
            {presets.map((p) => (
              <button
                key={p}
                className={`controls__preset-btn ${machine.applicationRate === p ? 'active' : ''}`}
                onClick={() => onSetRate(p)}
              >
                {p}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="controls__block">
        <span className="controls__label">Swath Width</span>
        <div className="controls__swath-row">
          <button
            className="controls__btn controls__btn--icon"
            onClick={() => onSwathChange(-2)}
            disabled={machine.swathWidth <= 12}
          >
            −
          </button>
          <span className="controls__swath-value">{machine.swathWidth} m</span>
          <button
            className="controls__btn controls__btn--icon"
            onClick={() => onSwathChange(2)}
            disabled={machine.swathWidth >= 36}
          >
            +
          </button>
        </div>
      </div>

      <div className="controls__block controls__block--spread">
        <button
          className={`controls__btn controls__btn--primary ${machine.isSpreading ? 'active' : ''}`}
          onClick={onToggleSpreading}
          aria-pressed={machine.isSpreading}
          aria-label={machine.isSpreading ? 'Stop' : 'Start'}
        >
          <span className="controls__btn-icon">{machine.isSpreading ? '■' : '▶'}</span>
          {machine.isSpreading ? 'Stop' : 'Start'}
        </button>
      </div>

      <div className="controls__block">
        <span className="controls__label">Mode</span>
        <div className="controls__mode-row">
          <button
            className={`controls__mode-btn ${machine.isAutoMode ? 'active' : ''}`}
            onClick={onToggleAutoMode}
            aria-pressed={machine.isAutoMode}
          >
            <span className={machine.isAutoMode ? 'active' : ''}>Auto</span>
            <span className={!machine.isAutoMode ? 'active' : ''}>Manual</span>
          </button>
        </div>
      </div>
    </section>
  );
}

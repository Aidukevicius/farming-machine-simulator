import './SectionControl.css';

export function SectionControl({ machine, onToggleSection }) {
  return (
    <div className="section-control">
      <span className="section-control__label">Sections</span>
      <div className="section-control__boom">
        <button
          className={`section-control__btn ${machine.sections.left ? 'active' : ''}`}
          onClick={() => onToggleSection('left')}
          aria-pressed={machine.sections.left}
          aria-label="Left section"
        >
          L
        </button>
        <button
          className={`section-control__btn ${machine.sections.center ? 'active' : ''}`}
          onClick={() => onToggleSection('center')}
          aria-pressed={machine.sections.center}
          aria-label="Center section"
        >
          C
        </button>
        <button
          className={`section-control__btn ${machine.sections.right ? 'active' : ''}`}
          onClick={() => onToggleSection('right')}
          aria-pressed={machine.sections.right}
          aria-label="Right section"
        >
          R
        </button>
      </div>
      <span className="section-control__count">
        {Object.values(machine.sections).filter(Boolean).length}/3
      </span>
    </div>
  );
}

import { useState, useEffect } from 'react';
import './JobBar.css';

export function JobBar({ machine, machineTypeConfig, products, onFieldChange, onJobChange, onProductChange, onMachineTypeChange }) {
  const [editingField, setEditingField] = useState(false);
  const [editingJob, setEditingJob] = useState(false);

  return (
    <div className="job-bar">
      <div className="job-bar__clock">
        <Clock />
      </div>

      <div className="job-bar__machine-type">
        <select
          value={machine.machineType}
          onChange={(e) => onMachineTypeChange(e.target.value)}
          className="job-bar__select"
          aria-label="Machine type"
        >
          <option value="spreader">Spreader</option>
          <option value="seeder">Seeder</option>
          <option value="sprayer">Sprayer</option>
        </select>
      </div>

      <div className="job-bar__job">
        {editingField ? (
          <input
            type="text"
            value={machine.fieldName}
            onChange={(e) => onFieldChange(e.target.value)}
            onBlur={() => setEditingField(false)}
            onKeyDown={(e) => e.key === 'Enter' && setEditingField(false)}
            className="job-bar__input"
            autoFocus
          />
        ) : (
          <span
            className="job-bar__field"
            onClick={() => setEditingField(true)}
            title="Click to edit"
          >
            {machine.fieldName}
          </span>
        )}
        <span className="job-bar__separator">›</span>
        {editingJob ? (
          <input
            type="text"
            value={machine.jobName}
            onChange={(e) => onJobChange(e.target.value)}
            onBlur={() => setEditingJob(false)}
            onKeyDown={(e) => e.key === 'Enter' && setEditingJob(false)}
            className="job-bar__input"
            autoFocus
          />
        ) : (
          <span
            className="job-bar__job-name"
            onClick={() => setEditingJob(true)}
            title="Click to edit"
          >
            {machine.jobName}
          </span>
        )}
      </div>

      <div className="job-bar__product">
        <select
          value={machine.product}
          onChange={(e) => onProductChange(e.target.value)}
          className="job-bar__select"
          aria-label="Product"
        >
          {products.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

function Clock() {
  const [time, setTime] = useState(() =>
    new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  );

  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return <span className="job-bar__time">{time}</span>;
}

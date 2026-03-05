import { useState, useEffect } from 'react';
import { StatusPanel } from './components/StatusPanel';
import { Controls } from './components/Controls';
import { Warnings } from './components/Warnings';
import { ApplicationChart } from './components/ApplicationChart';
import { JobBar } from './components/JobBar';
import { EventLog } from './components/EventLog';
import {
  fetchMachineStatus,
  getState,
  getMachineTypeConfig,
  getProducts,
  setMachineType,
  setProduct,
  setFieldName,
  setJobName,
  increaseApplicationRate,
  decreaseApplicationRate,
  setApplicationRate,
  setSwathWidth,
  toggleSpreading,
  toggleAutoMode,
  toggleSection,
  simulateTick,
  resetTank,
} from './api/machineApi';
import './App.css';

function App() {
  const [machine, setMachine] = useState(null);
  const [rateHistory, setRateHistory] = useState(Array(30).fill(150));
  const [loading, setLoading] = useState(true);
  const [screen, setScreen] = useState('main');

  useEffect(() => {
    fetchMachineStatus().then((data) => {
      setMachine(data);
      setRateHistory(Array(30).fill(data.applicationRate));
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!machine) return;
    const interval = setInterval(() => {
      const newState = simulateTick();
      setMachine(newState);
      if (newState.isSpreading) {
        setRateHistory((h) => [...h.slice(-29), newState.applicationRate]);
      }
    }, machine.isSpreading ? 200 : 500);
    return () => clearInterval(interval);
  }, [machine?.isSpreading]);

  const handleMachineTypeChange = async (type) => {
    const res = await setMachineType(type);
    setMachine(res);
    setRateHistory(Array(30).fill(res.applicationRate));
  };

  const handleProductChange = async (product) => {
    const res = await setProduct(product);
    setMachine(res);
  };

  const handleFieldChange = async (name) => {
    const res = await setFieldName(name);
    setMachine(res);
  };

  const handleJobChange = async (name) => {
    const res = await setJobName(name);
    setMachine(res);
  };

  const handleIncreaseRate = async () => {
    const config = getMachineTypeConfig();
    const res = await increaseApplicationRate(config ? Math.round((config.rateMax - config.rateMin) / 20) || 10 : 10);
    setMachine(res);
    setRateHistory((h) => [...h.slice(-29), res.applicationRate]);
  };

  const handleDecreaseRate = async () => {
    const config = getMachineTypeConfig();
    const res = await decreaseApplicationRate(config ? Math.round((config.rateMax - config.rateMin) / 20) || 10 : 10);
    setMachine(res);
    setRateHistory((h) => [...h.slice(-29), res.applicationRate]);
  };

  const handleSetRate = async (rate) => {
    const res = await setApplicationRate(rate);
    setMachine(res);
    setRateHistory((h) => [...h.slice(-29), res.applicationRate]);
  };

  const handleSwathChange = async (delta) => {
    const newWidth = Math.max(12, Math.min(36, machine.swathWidth + delta));
    const res = await setSwathWidth(newWidth);
    setMachine(res);
  };

  const handleToggleSpreading = async () => {
    const res = await toggleSpreading();
    setMachine(res);
  };

  const handleToggleAutoMode = async () => {
    const res = await toggleAutoMode();
    setMachine(res);
  };

  const handleToggleSection = async (section) => {
    const res = await toggleSection(section);
    setMachine(res);
  };

  const handleResetTank = () => {
    const res = resetTank();
    setMachine(res);
  };

  if (loading || !machine) {
    return (
      <div className="app app--loading">
        <div className="loading-spinner" />
        <p>Connecting to machine...</p>
      </div>
    );
  }

  const machineTypeConfig = getMachineTypeConfig();
  const products = getProducts();

  return (
    <div className="app">
      <div className="app__bezel">
        <header className="app__header">
          <div className="app__header-content">
            <h1 className="app__title">{machineTypeConfig?.label || 'Spreader'} Control</h1>
            <span className="app__subtitle">Unit 01</span>
          </div>
          <JobBar
            machine={machine}
            machineTypeConfig={machineTypeConfig}
            products={products}
            onFieldChange={handleFieldChange}
            onJobChange={handleJobChange}
            onProductChange={handleProductChange}
            onMachineTypeChange={handleMachineTypeChange}
          />
          <div className="app__tabs">
            <button
              className={`app__tab ${screen === 'main' ? 'active' : ''}`}
              onClick={() => setScreen('main')}
            >
              Main
            </button>
            <button
              className={`app__tab ${screen === 'log' ? 'active' : ''}`}
              onClick={() => setScreen('log')}
            >
              Log
            </button>
          </div>
        </header>

        <main className="app__main">
          {screen === 'main' && (
            <div className="app__grid">
              <div className="app__status-wrapper">
                <StatusPanel machine={machine} machineTypeConfig={machineTypeConfig} />
              </div>

              <div className="app__controls-wrapper">
                <Controls
                  machine={machine}
                  machineTypeConfig={machineTypeConfig}
                  onIncreaseRate={handleIncreaseRate}
                  onDecreaseRate={handleDecreaseRate}
                  onSetRate={handleSetRate}
                  onToggleSpreading={handleToggleSpreading}
                  onToggleAutoMode={handleToggleAutoMode}
                  onSwathChange={handleSwathChange}
                  onToggleSection={handleToggleSection}
                />
              </div>

              <div className="app__warnings-wrapper">
                <Warnings machine={machine} />
              </div>

              <div className="app__chart-wrapper">
                <ApplicationChart
                history={rateHistory}
                unit={machineTypeConfig?.unit || 'kg/ha'}
                rateMin={machineTypeConfig?.rateMin || 50}
                rateMax={machineTypeConfig?.rateMax || 400}
              />
              </div>
            </div>
          )}

          {screen === 'log' && (
            <div className="app__log-screen">
              <EventLog events={machine.events} />
            </div>
          )}
        </main>

        <footer className="app__footer">
          <button className="app__reset" onClick={handleResetTank}>
            Reset
          </button>
        </footer>
      </div>
    </div>
  );
}

export default App;

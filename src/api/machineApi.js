/**
 * Simulated API for farming machine (fertilizer spreader, seeder, sprayer)
 * Single source of truth - all state lives here
 */

const MACHINE_TYPES = {
  spreader: { label: 'Spreader', unit: 'kg/ha', rateMin: 50, rateMax: 400 },
  seeder: { label: 'Seeder', unit: 'kg/ha', rateMin: 20, rateMax: 250 },
  sprayer: { label: 'Sprayer', unit: 'L/ha', rateMin: 50, rateMax: 600 },
};

const PRODUCTS = {
  spreader: ['NPK 20-10-10', 'Urea 46%', 'Potash', 'DAP 18-46-0', 'Custom blend'],
  seeder: ['Winter wheat', 'Spring barley', 'Corn', 'Soybean', 'Canola'],
  sprayer: ['Herbicide A', 'Fungicide B', 'Insecticide C', 'Adjuvant', 'Water'],
};

let machineState = {
  machineType: 'spreader',
  speed: 0,
  applicationRate: 150,
  targetRate: 150,
  tankLevel: 78,
  tankCapacity: 2000,
  gpsConnected: true,
  isSpreading: false,
  isAutoMode: true,
  sensorError: false,
  product: 'NPK 20-10-10',
  fieldName: 'North Field A',
  jobName: 'Fertilizer Pass 1',
  sections: { left: true, center: true, right: true },
  areaCovered: 0,
  totalApplied: 0,
  workTime: 0,
  fanRpm: 0,
  swathWidth: 24,
  lastUpdate: 0,
  events: [],
};

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function addEvent(type, message) {
  const time = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  machineState.events = [{ time, type, message }, ...machineState.events].slice(0, 20);
}

export function getState() {
  return { ...machineState, events: [...machineState.events] };
}

export function getMachineTypeConfig() {
  return MACHINE_TYPES[machineState.machineType];
}

export function getProducts() {
  return PRODUCTS[machineState.machineType] || PRODUCTS.spreader;
}

export async function fetchMachineStatus() {
  await delay(200);
  return getState();
}

export async function setMachineType(type) {
  await delay(150);
  machineState.machineType = type;
  machineState.product = getProducts()[0];
  const config = MACHINE_TYPES[type];
  machineState.applicationRate = Math.round((config.rateMin + config.rateMax) / 2);
  machineState.targetRate = machineState.applicationRate;
  addEvent('info', `Switched to ${config.label}`);
  return getState();
}

export async function setProduct(product) {
  await delay(100);
  machineState.product = product;
  addEvent('info', `Product: ${product}`);
  return getState();
}

export async function setFieldName(name) {
  machineState.fieldName = name;
  return getState();
}

export async function setJobName(name) {
  machineState.jobName = name;
  return getState();
}

export async function setApplicationRate(rate) {
  await delay(150);
  const config = MACHINE_TYPES[machineState.machineType];
  machineState.applicationRate = Math.max(config.rateMin, Math.min(config.rateMax, Math.round(rate)));
  machineState.targetRate = machineState.applicationRate;
  return getState();
}

export async function increaseApplicationRate(step = 10) {
  return setApplicationRate(machineState.applicationRate + step);
}

export async function decreaseApplicationRate(step = 10) {
  return setApplicationRate(machineState.applicationRate - step);
}

export async function toggleSpreading() {
  await delay(100);
  machineState.isSpreading = !machineState.isSpreading;
  addEvent(machineState.isSpreading ? 'start' : 'stop', machineState.isSpreading ? 'Spreading started' : 'Spreading stopped');
  return getState();
}

export async function toggleAutoMode() {
  await delay(100);
  machineState.isAutoMode = !machineState.isAutoMode;
  addEvent('info', machineState.isAutoMode ? 'Auto mode' : 'Manual mode');
  return getState();
}

export async function toggleSection(section) {
  await delay(50);
  machineState.sections[section] = !machineState.sections[section];
  const active = Object.values(machineState.sections).filter(Boolean).length;
  addEvent('info', `Sections: ${active}/3 active`);
  return getState();
}

export function simulateTick() {
  const now = Date.now();
  const dt = machineState.lastUpdate > 0
    ? Math.min(1, (now - machineState.lastUpdate) / 1000)
    : 0.5;
  machineState.lastUpdate = now;

  if (machineState.isSpreading) {
    const activeSections = Object.values(machineState.sections).filter(Boolean).length;
    const sectionFactor = activeSections / 3;

    machineState.speed = 5.5 + Math.random() * 2.5;
    machineState.fanRpm = 480 + Math.floor(Math.random() * 40);

    const effectiveRate = machineState.applicationRate * sectionFactor;
    const haPerSecond = (machineState.speed / 3.6) * (machineState.swathWidth / 10000);
    const kgPerSecond = effectiveRate * haPerSecond;
    const litersPerSecond = kgPerSecond * 0.9;

    machineState.areaCovered += haPerSecond * dt;
    machineState.totalApplied += kgPerSecond * dt;
    machineState.workTime += dt;

    const percentConsumed = (litersPerSecond / machineState.tankCapacity) * 100 * dt;
    machineState.tankLevel = Math.max(0, machineState.tankLevel - percentConsumed);

    if (Math.random() < 0.015) {
      machineState.sensorError = !machineState.sensorError;
      if (machineState.sensorError) addEvent('warning', 'Sensor error');
    }
    if (Math.random() < 0.008) {
      machineState.gpsConnected = !machineState.gpsConnected;
      if (!machineState.gpsConnected) addEvent('warning', 'GPS lost');
    }
  } else {
    machineState.speed = 0;
    machineState.fanRpm = 0;
  }

  return getState();
}

export function resetTank() {
  machineState.tankLevel = 100;
  machineState.gpsConnected = true;
  machineState.sensorError = false;
  machineState.areaCovered = 0;
  machineState.totalApplied = 0;
  machineState.workTime = 0;
  addEvent('info', 'Tank refilled, session reset');
  return getState();
}

export function resetAll() {
  machineState = {
    ...machineState,
    speed: 0,
    applicationRate: 150,
    targetRate: 150,
    tankLevel: 78,
    isSpreading: false,
    areaCovered: 0,
    totalApplied: 0,
    workTime: 0,
    fanRpm: 0,
  };
  return getState();
}

export async function setSwathWidth(width) {
  await delay(100);
  machineState.swathWidth = Math.max(12, Math.min(36, Math.round(width)));
  return getState();
}

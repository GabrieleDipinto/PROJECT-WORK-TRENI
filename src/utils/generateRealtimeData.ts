export interface RealtimeData {
  timestamp: string;
  speed: number;
  power: number;
  energy: number;
  mass: number;
  powerType: string;
}

export function generateRealtimeData(): RealtimeData {
  const baseSpeed = 120;
  const basePower = 3500;
  const baseEnergy = 1250;

  return {
    timestamp: new Date().toISOString(),
    speed: Math.round(baseSpeed + (Math.random() * 20 - 10)),
    power: Math.round(basePower + (Math.random() * 500 - 250)),
    energy: Math.round(baseEnergy + Math.random() * 10),
    mass: 450,
    powerType: 'Elettrica'
  };
}



export interface Vehicle {
  id: string;
  plateNumber: string;
  vehicleType: 'truck' | 'trailer' | 'container' | 'other';
  driver: string;
  company: string;
}

export interface WeighingRecord {
  id: string;
  vehicle: Vehicle;
  grossWeight: number;
  tareWeight: number;
  netWeight: number;
  weighingTime: Date;
  operator: string;
  material: string;
  destination?: string;
  remarks?: string;
  status: 'pending' | 'completed' | 'cancelled';
}

export interface WeighbridgeConfig {
  id: string;
  name: string;
  capacity: number;
  unit: 'kg' | 'ton';
  precision: number;
  isActive: boolean;
}

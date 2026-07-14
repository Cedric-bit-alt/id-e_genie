export type PharmacyStatus = 'open' | 'on_duty' | 'closing_soon' | 'closed';

export interface Pharmacy {
  id: string;
  name: string;
  address: string;
  district: string;
  distanceMeters: number;
  travelMinutes: number;
  travelMode: 'walk' | 'car';
  status: PharmacyStatus;
  hoursLabel: string;
  onDuty?: boolean;
  price?: number;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  packaging: string;
  price: number;
  currency: string;
  imageUrl: string;
  posology: string;
  certified: boolean;
  availableIn: Array<{ pharmacyId: string; price: number }>;
}

export interface HealthDocument {
  id: string;
  title: string;
  category: 'ordonnance' | 'analyse' | 'antecedent' | 'vaccination';
  count?: number;
  updatedAt?: string;
}

export interface HealthTip {
  id: string;
  title: string;
  body: string;
  icon: string;
}

export interface Patient {
  id: string;
  fullName: string;
  patientId: string;
  validity: string;
  encryption: string;
}

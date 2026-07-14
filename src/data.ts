import type { HealthDocument, HealthTip, Medication, Patient, Pharmacy } from './types';

export const pharmacies: Pharmacy[] = [
  {
    id: 'st-jean',
    name: 'Pharmacie St. Jean',
    address: 'Rue des Banques, Plateau',
    district: 'Plateau',
    distanceMeters: 200,
    travelMinutes: 3,
    travelMode: 'walk',
    status: 'on_duty',
    hoursLabel: 'Ouvert 24/7',
    onDuty: true,
    price: 1500,
  },
  {
    id: 'plateau',
    name: 'Pharmacie du Plateau',
    address: 'Av. Chardy, Abidjan',
    district: 'Plateau',
    distanceMeters: 450,
    travelMinutes: 10,
    travelMode: 'walk',
    status: 'closing_soon',
    hoursLabel: 'Ferme bientôt (19:00)',
    price: 1550,
  },
  {
    id: 'amitie',
    name: "Pharmacie de l'Amitié",
    address: 'Rue du Commerce, Plateau',
    district: 'Plateau',
    distanceMeters: 800,
    travelMinutes: 12,
    travelMode: 'walk',
    status: 'closed',
    hoursLabel: 'Fermé - Ouvre à 08:00',
  },
  {
    id: 'cocody-grande',
    name: 'Grande Pharmacie de Cocody',
    address: 'Cocody Centre',
    district: 'Cocody',
    distanceMeters: 2400,
    travelMinutes: 5,
    travelMode: 'car',
    status: 'open',
    hoursLabel: 'Ouvert 24h/24',
    price: 1500,
  },
  {
    id: 'lagunes',
    name: 'Pharmacie des Lagunes',
    address: 'Cocody Centre',
    district: 'Cocody',
    distanceMeters: 2400,
    travelMinutes: 5,
    travelMode: 'car',
    status: 'open',
    hoursLabel: 'Ouvert',
    price: 1475,
  },
  {
    id: 'espoir',
    name: "Pharmacie de l'Espoir",
    address: 'Marcory Résidentiel',
    district: 'Marcory',
    distanceMeters: 2500,
    travelMinutes: 8,
    travelMode: 'car',
    status: 'open',
    hoursLabel: 'Ouvert',
    price: 1475,
  },
];

export const medications: Medication[] = [
  {
    id: 'paracetamol-500',
    name: 'Paracétamol 500mg',
    dosage: '500 mg',
    packaging: 'Boîte de 16 comprimés sécables',
    price: 1500,
    currency: 'FCFA',
    imageUrl:
      'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=80',
    posology:
      '1 à 2 comprimés par prise, à renouveler si besoin au bout de 4 heures minimum. Ne pas dépasser 6 comprimés par jour.',
    certified: true,
    availableIn: [
      { pharmacyId: 'cocody-grande', price: 1500 },
      { pharmacyId: 'st-jean', price: 1550 },
      { pharmacyId: 'espoir', price: 1475 },
      { pharmacyId: 'plateau', price: 1550 },
      { pharmacyId: 'lagunes', price: 1475 },
    ],
  },
  {
    id: 'ibuprofene-400',
    name: 'Ibuprofène 400mg',
    dosage: '400 mg',
    packaging: 'Boîte de 20 comprimés',
    price: 2200,
    currency: 'FCFA',
    imageUrl:
      'https://images.unsplash.com/photo-1550572017-edd951b55104?auto=format&fit=crop&w=800&q=80',
    posology:
      '1 comprimé toutes les 6 à 8 heures. Ne pas dépasser 3 prises par jour. À prendre au cours d’un repas.',
    certified: true,
    availableIn: [
      { pharmacyId: 'st-jean', price: 2200 },
      { pharmacyId: 'cocody-grande', price: 2150 },
    ],
  },
];

export const healthDocuments: HealthDocument[] = [
  { id: 'ord', title: 'Mes Ordonnances', category: 'ordonnance', count: 12 },
  { id: 'ana', title: 'Analyses PDF', category: 'analyse', updatedAt: '14 Oct.' },
  { id: 'ant', title: 'Antécédents', category: 'antecedent' },
  { id: 'vac', title: 'Vaccinations', category: 'vaccination' },
];

export const healthTips: HealthTip[] = [
  {
    id: 'hydration',
    title: 'Hydratation Essentielle',
    body: "Buvez au moins 1,5 L d'eau par jour pour maintenir une bonne santé rénale.",
    icon: 'water_drop',
  },
  {
    id: 'sleep',
    title: 'Sommeil Réparateur',
    body: 'Un adulte a besoin de 7 à 9 heures de sommeil pour un système immunitaire optimal.',
    icon: 'bedtime',
  },
];

export const patient: Patient = {
  id: 'jean-marc-koffi',
  fullName: 'Jean-Marc Koffi',
  patientId: 'IVP-882-9910',
  validity: 'VALIDE 2026',
  encryption: 'Chiffrement AES-256 actif',
};

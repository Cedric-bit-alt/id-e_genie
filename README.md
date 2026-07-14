# IVOIR.PHARMA — Application React

Portage en application React (Vite + TypeScript + Tailwind) des maquettes HTML du dossier `stitch_ivoirpharma_health_hub/`.

## Fonctionnalités

- **Accueil** : recherche, actions rapides (Pharmacies de garde, Carnet, Commander), pharmacies proches, conseils santé.
- **Pharmacies de Garde** : recherche + filtres (Ouvert / Assurances / En garde), cartes pharmacie avec statut (`En garde`, `Ouvert`, `Ferme bientôt`, `Fermé`), CTA "Voir les stocks".
- **Détails Médicament** : identité produit, posologie, disponibilité chez plusieurs pharmacies, modes de paiement, barre d'action "Réserver et Livrer" + favoris.
- **Mon Carnet Santé** : carte santé numérique (QR + ID patient chiffré), documents (Ordonnances, Analyses, Antécédents, Vaccinations), ajout de document.
- **Profil** : informations patient, statistiques, réglages (2FA, paiements, notifications…).

## Stack

- React 18 + TypeScript
- Vite 5
- Tailwind CSS 3 (tokens du design system `ivoir_pharma_clinical/DESIGN.md`)
- React Router 6
- Material Symbols Outlined + Inter (via Google Fonts)

## Démarrage

```bash
npm install
npm run dev
```

Application disponible sur http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Structure

```
src/
  App.tsx              # Routes principales
  main.tsx             # Bootstrap React + Router
  index.css            # Base Tailwind + utilitaires
  data.ts              # Données mockées (pharmacies, médicaments, patient…)
  types.ts             # Types du domaine
  components/          # UI partagée (TopBar, BottomNav, Icon, AppShell)
  lib/format.ts        # Helpers (distance, prix, statut)
  screens/             # Écrans : Home, Pharmacies, MedicationDetail, HealthRecord, Profile
```

Les couleurs, typographies, spacings et rayons du fichier `DESIGN.md` sont directement mappés dans `tailwind.config.js` pour respecter le design system existant.

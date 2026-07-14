import { Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { HomeScreen } from './screens/HomeScreen';
import { PharmaciesScreen } from './screens/PharmaciesScreen';
import { MedicationDetailScreen } from './screens/MedicationDetailScreen';
import { HealthRecordScreen } from './screens/HealthRecordScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { NotFoundScreen } from './screens/NotFoundScreen';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<HomeScreen />} />
        <Route path="/pharmacies" element={<PharmaciesScreen />} />
        <Route path="/medicaments/:id" element={<MedicationDetailScreen />} />
        <Route path="/carnet" element={<HealthRecordScreen />} />
        <Route path="/profil" element={<ProfileScreen />} />
        <Route path="*" element={<NotFoundScreen />} />
      </Route>
    </Routes>
  );
}

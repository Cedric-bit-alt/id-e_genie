import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { SplashScreen } from './components/SplashScreen';
import { HomeScreen } from './screens/HomeScreen';
import { PharmaciesScreen } from './screens/PharmaciesScreen';
import { MedicationDetailScreen } from './screens/MedicationDetailScreen';
import { HealthRecordScreen } from './screens/HealthRecordScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { NotFoundScreen } from './screens/NotFoundScreen';

export default function App() {
  const [booted, setBooted] = useState(false);

  // Hide the inline boot splash from index.html as soon as React mounts,
  // then the React SplashScreen takes over for a smooth branded transition.
  useEffect(() => {
    const el = document.getElementById('boot-splash');
    if (!el) return;
    el.classList.add('is-hidden');
    const t = window.setTimeout(() => el.remove(), 500);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      {!booted && <SplashScreen onFinished={() => setBooted(true)} />}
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
    </>
  );
}

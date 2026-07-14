import { TopBar } from '../components/TopBar';
import { Icon } from '../components/Icon';
import { patient } from '../data';

const settings = [
  { icon: 'notifications', label: 'Notifications', hint: 'Ordonnances & rappels' },
  { icon: 'shield_lock', label: 'Sécurité & 2FA', hint: 'Biométrie activée' },
  { icon: 'payments', label: 'Moyens de paiement', hint: 'Orange, MTN, Wave' },
  { icon: 'family_restroom', label: 'Profils partagés', hint: 'Famille & aidants' },
  { icon: 'help', label: 'Aide & assistance', hint: 'Support 24/7' },
  { icon: 'logout', label: 'Se déconnecter' },
];

export function ProfileScreen() {
  return (
    <>
      <TopBar />
      <main className="flex-1">
        <div className="max-w-screen-md mx-auto px-md py-lg space-y-lg">
          <section className="bg-surface-container-lowest rounded-2xl shadow-card border border-outline-variant p-lg flex items-center gap-md">
            <div className="w-16 h-16 rounded-full bg-primary-container flex items-center justify-center text-on-primary text-title-md font-bold">
              JK
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-title-md text-on-surface truncate">{patient.fullName}</h2>
              <p className="text-label-md text-on-surface-variant">ID · {patient.patientId}</p>
              <div className="mt-xs inline-flex items-center gap-1 text-primary text-label-sm">
                <Icon name="verified_user" filled size={16} />
                <span>{patient.validity}</span>
              </div>
            </div>
            <button
              type="button"
              className="p-2 rounded-full text-on-surface-variant hover:bg-surface-container transition-colors"
              aria-label="Modifier le profil"
            >
              <Icon name="edit" />
            </button>
          </section>

          <section className="grid grid-cols-3 gap-md">
            <StatCard icon="history_edu" label="Ordonnances" value="12" />
            <StatCard icon="local_pharmacy" label="Réservations" value="4" />
            <StatCard icon="favorite" label="Favoris" value="7" />
          </section>

          <section className="bg-surface-container-lowest rounded-2xl shadow-card border border-outline-variant divide-y divide-outline-variant/60">
            {settings.map((setting) => (
              <button
                key={setting.label}
                type="button"
                className="w-full flex items-center gap-md px-md py-md hover:bg-surface-container-low transition-colors text-left tap-highlight-transparent"
              >
                <span className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
                  <Icon name={setting.icon} />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-body-md font-semibold text-on-surface">
                    {setting.label}
                  </span>
                  {setting.hint && (
                    <span className="block text-label-sm text-on-surface-variant">
                      {setting.hint}
                    </span>
                  )}
                </span>
                <Icon name="chevron_right" className="text-on-surface-variant" />
              </button>
            ))}
          </section>

          <p className="text-center text-label-sm text-on-surface-variant">
            Version 1.0 · © 2026 IVOIR.PHARMA
          </p>
        </div>
      </main>
    </>
  );
}

function StatCard({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-md text-center shadow-card">
      <div className="w-10 h-10 mx-auto rounded-full bg-primary/10 text-primary flex items-center justify-center mb-xs">
        <Icon name={icon} filled />
      </div>
      <p className="text-title-md font-bold text-on-surface">{value}</p>
      <p className="text-label-sm text-on-surface-variant">{label}</p>
    </div>
  );
}

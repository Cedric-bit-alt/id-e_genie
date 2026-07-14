import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { TopBar } from '../components/TopBar';
import { Icon } from '../components/Icon';
import { medications, pharmacies } from '../data';
import { formatDistance, formatPrice } from '../lib/format';

const payments = [
  { id: 'orange', label: 'Orange', color: 'bg-secondary-container text-on-secondary' },
  { id: 'mtn', label: 'MTN', color: 'bg-[#0b132b] text-[#ffcc00]' },
  { id: 'wave', label: 'Wave', color: 'bg-[#1a53ff] text-white' },
];

export function MedicationDetailScreen() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [favourite, setFavourite] = useState(false);

  const medication = useMemo(
    () => medications.find((m) => m.id === id) ?? medications[0],
    [id],
  );

  const availability = medication.availableIn
    .map((entry) => {
      const pharmacy = pharmacies.find((p) => p.id === entry.pharmacyId);
      return pharmacy ? { pharmacy, price: entry.price } : null;
    })
    .filter((v): v is { pharmacy: (typeof pharmacies)[number]; price: number } => Boolean(v));

  return (
    <>
      <TopBar showBack showAvatar />
      <main className="flex-1 pb-32">
        <div className="max-w-screen-md mx-auto px-md py-lg space-y-lg">
          {/* Product image + identity */}
          <section className="relative bg-surface-container-lowest rounded-xl shadow-card border border-outline-variant overflow-hidden">
            <div className="absolute inset-0 bg-medical-pattern opacity-30 pointer-events-none" />
            <div className="aspect-square flex items-center justify-center p-8">
              <img
                src={medication.imageUrl}
                alt={medication.name}
                className="w-full h-full object-contain drop-shadow-xl"
              />
            </div>
            {medication.certified && (
              <div className="absolute top-4 right-4 bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-label-sm font-bold flex items-center gap-1">
                <Icon name="verified" filled size={16} />
                Certifié
              </div>
            )}
          </section>

          <section className="space-y-md">
            <div className="flex justify-between items-start gap-md">
              <div>
                <h2 className="text-headline-lg-mobile text-primary font-bold">
                  {medication.name}
                </h2>
                <p className="text-on-surface-variant text-label-md mt-1">{medication.packaging}</p>
              </div>
              <span className="text-headline-lg-mobile font-bold text-secondary whitespace-nowrap">
                {formatPrice(medication.price, medication.currency)}
              </span>
            </div>

            <div className="bg-surface-container-low p-md rounded-xl border border-outline-variant flex items-start gap-3">
              <Icon name="info" className="text-primary" />
              <p className="text-label-md text-on-surface-variant">
                <span className="font-bold text-on-surface">Posologie :</span> {medication.posology}
              </p>
            </div>
          </section>

          {/* Availability */}
          <section className="space-y-md">
            <div className="flex items-center justify-between">
              <h3 className="text-title-md text-on-surface flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-primary" />
                </span>
                Disponible dans {availability.length} pharmacies proches
              </h3>
              <button
                type="button"
                className="text-primary text-label-md font-medium hover:underline"
                onClick={() => navigate('/pharmacies')}
              >
                Voir carte
              </button>
            </div>

            <div className="space-y-md">
              {availability.map(({ pharmacy, price }) => (
                <article
                  key={pharmacy.id}
                  className="bg-surface-container-lowest p-md rounded-xl border border-outline-variant shadow-card flex items-center justify-between gap-md hover:border-primary transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <h4 className="text-title-md text-on-surface truncate">{pharmacy.name}</h4>
                    <div className="flex items-center gap-3 text-label-sm text-on-surface-variant">
                      <span className="flex items-center gap-1">
                        <Icon name="location_on" size={16} />
                        {formatDistance(pharmacy.distanceMeters)}
                      </span>
                      <span
                        className={`flex items-center gap-1 ${
                          pharmacy.status === 'closed' ? 'text-on-surface-variant' : 'text-primary'
                        }`}
                      >
                        <Icon
                          name="schedule"
                          size={16}
                          filled={pharmacy.status !== 'closed'}
                        />
                        {pharmacy.hoursLabel}
                      </span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold text-secondary">
                      {formatPrice(price, medication.currency)}
                    </p>
                    <button
                      type="button"
                      className="mt-2 flex items-center gap-1 text-primary border border-primary px-3 py-1 rounded-full text-label-sm hover:bg-primary hover:text-on-primary transition-all font-bold"
                    >
                      <Icon name="directions" size={16} />
                      Itinéraire
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Payment methods */}
          <section className="pt-md border-t border-outline-variant">
            <p className="text-label-sm text-on-surface-variant mb-md uppercase tracking-wider font-bold">
              Modes de paiement acceptés
            </p>
            <div className="flex items-center gap-md">
              {payments.map((p) => (
                <div key={p.id} className="flex flex-col items-center gap-1">
                  <div
                    className={`w-14 h-14 rounded-lg border border-outline-variant flex items-center justify-center text-label-sm font-bold shadow-sm ${p.color}`}
                  >
                    {p.label.slice(0, 3).toUpperCase()}
                  </div>
                  <span className="text-[10px] font-bold">{p.label}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Fixed action bar */}
      <div className="fixed bottom-16 left-0 right-0 z-30 bg-surface-container-lowest border-t border-outline-variant shadow-top-nav px-md py-3 flex items-center gap-md">
        <button
          type="button"
          className="flex-1 bg-secondary-container text-on-secondary py-3 rounded-xl font-bold text-body-lg flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md"
        >
          <Icon name="shopping_cart_checkout" />
          Réserver et Livrer
        </button>
        <button
          type="button"
          onClick={() => setFavourite((v) => !v)}
          className={`p-3 border-2 rounded-xl transition-all active:scale-95 ${
            favourite
              ? 'border-primary bg-primary text-on-primary'
              : 'border-primary text-primary hover:bg-surface-container-low'
          }`}
          aria-label="Ajouter aux favoris"
          aria-pressed={favourite}
        >
          <Icon name="favorite" filled={favourite} />
        </button>
      </div>
    </>
  );
}

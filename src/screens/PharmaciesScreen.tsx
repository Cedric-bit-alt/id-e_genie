import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TopBar } from '../components/TopBar';
import { Icon } from '../components/Icon';
import { pharmacies } from '../data';
import { formatDistance } from '../lib/format';
import type { Pharmacy } from '../types';

type Filter = 'all' | 'open' | 'on_duty' | 'insurance';

const filters: Array<{ id: Filter; label: string; icon: string }> = [
  { id: 'open', label: 'Ouvert maintenant', icon: 'event_available' },
  { id: 'insurance', label: 'Assurances', icon: 'security' },
  { id: 'on_duty', label: 'En garde', icon: 'emergency' },
];

export function PharmaciesScreen() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('Abidjan Plateau');
  const [active, setActive] = useState<Filter>('open');

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return pharmacies.filter((p) => {
      if (active === 'on_duty' && p.status !== 'on_duty') return false;
      if (active === 'open' && p.status === 'closed') return false;
      if (!term) return true;
      return (
        p.name.toLowerCase().includes(term) ||
        p.address.toLowerCase().includes(term) ||
        p.district.toLowerCase().includes(term)
      );
    });
  }, [query, active]);

  return (
    <>
      <TopBar location="Plateau" />
      <main className="flex-1 relative bg-surface-dim overflow-hidden flex flex-col">
        <div className="absolute inset-0 map-dots opacity-40 pointer-events-none -z-10" />

        {/* Search + filters */}
        <div className="px-md pt-md space-y-sm bg-surface-container-lowest pb-sm shadow-sm z-20">
          <div className="flex items-center bg-surface-container-lowest p-1 rounded-xl shadow-card border border-outline-variant">
            <div className="flex-1 flex items-center px-sm gap-2">
              <Icon name="search" className="text-on-surface-variant" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent border-none focus:ring-0 text-body-md py-2 outline-none"
                placeholder="Rechercher une pharmacie..."
                type="text"
              />
            </div>
            <div className="h-8 w-px bg-outline-variant mx-1" />
            <button type="button" className="p-2 text-primary" aria-label="Filtres">
              <Icon name="tune" />
            </button>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
            {filters.map((f) => {
              const on = active === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActive(on ? 'all' : f.id)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-label-md flex items-center gap-2 border transition-colors ${
                    on
                      ? 'bg-primary text-on-primary border-primary shadow-sm'
                      : 'bg-surface-container-lowest text-on-surface border-outline-variant'
                  }`}
                >
                  <Icon name={f.icon} size={18} />
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-md py-md space-y-md z-10 pb-8">
          <div className="flex justify-between items-center mb-1 px-1">
            <h2 className="text-title-md text-on-surface">
              {filtered.length} pharmacie{filtered.length > 1 ? 's' : ''} à proximité
            </h2>
            <button type="button" className="text-primary text-label-md font-bold">
              Voir tout
            </button>
          </div>

          {filtered.map((p) => (
            <PharmacyCard
              key={p.id}
              pharmacy={p}
              onSelect={() => navigate('/medicaments/paracetamol-500')}
            />
          ))}

          {filtered.length === 0 && (
            <div className="text-center py-xl text-on-surface-variant">
              <Icon name="search_off" size={40} />
              <p className="mt-sm text-label-md">Aucune pharmacie ne correspond à votre recherche.</p>
            </div>
          )}
        </div>
      </main>
    </>
  );
}

interface PharmacyCardProps {
  pharmacy: Pharmacy;
  onSelect: () => void;
}

function PharmacyCard({ pharmacy, onSelect }: PharmacyCardProps) {
  const isOnDuty = pharmacy.status === 'on_duty';
  const isClosing = pharmacy.status === 'closing_soon';
  const isClosed = pharmacy.status === 'closed';

  return (
    <article className="p-md rounded-xl bg-surface-container-lowest border border-outline-variant shadow-card">
      <div className="flex justify-between items-start gap-md">
        <div className="flex flex-col gap-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-title-md text-on-surface truncate">{pharmacy.name}</h3>
            {isOnDuty && (
              <span className="bg-primary-container text-on-primary-container px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wide uppercase">
                EN GARDE
              </span>
            )}
          </div>
          <p className="text-label-md text-on-surface-variant flex items-center gap-1">
            <Icon name="location_on" size={16} className="text-primary" />
            <span className="truncate">{pharmacy.address}</span>
          </p>
        </div>
        <div className="text-right shrink-0">
          <span
            className={`text-label-md font-bold ${
              isClosed ? 'text-on-surface-variant' : 'text-primary'
            }`}
          >
            {formatDistance(pharmacy.distanceMeters)}
          </span>
          <div className="mt-0.5">
            {isOnDuty && (
              <div className="flex items-center justify-end gap-1.5">
                <span className="w-2 h-2 rounded-full bg-primary shadow-sm" />
                <span className="text-[11px] text-primary font-semibold uppercase tracking-tight">
                  {pharmacy.hoursLabel}
                </span>
              </div>
            )}
            {isClosing && (
              <p className="text-[11px] text-secondary font-bold uppercase tracking-tight">
                {pharmacy.hoursLabel}
              </p>
            )}
            {isClosed && (
              <p className="text-[11px] text-on-surface-variant font-medium">
                {pharmacy.hoursLabel}
              </p>
            )}
            {!isOnDuty && !isClosing && !isClosed && (
              <p className="text-[11px] text-primary font-semibold uppercase">
                {pharmacy.hoursLabel}
              </p>
            )}
          </div>
        </div>
      </div>
      <div className="flex gap-sm mt-md">
        <button
          type="button"
          onClick={onSelect}
          className="flex-1 bg-primary text-on-primary py-3 rounded-lg text-label-md font-bold shadow-md active:scale-95 transition-transform"
        >
          Voir les stocks
        </button>
        <button
          type="button"
          className="p-3 border-2 border-outline-variant rounded-lg text-primary hover:bg-surface transition-colors active:scale-95"
          aria-label="Itinéraire"
        >
          <Icon name="directions" />
        </button>
      </div>
    </article>
  );
}

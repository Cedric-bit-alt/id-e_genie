import { Link, useNavigate } from 'react-router-dom';
import { TopBar } from '../components/TopBar';
import { Icon } from '../components/Icon';
import { healthTips, pharmacies } from '../data';
import { formatDistance, statusColor } from '../lib/format';

export function HomeScreen() {
  const navigate = useNavigate();
  const nearby = pharmacies.slice(0, 4);

  return (
    <>
      <TopBar />
      <main className="flex-1">
        {/* Search hero */}
        <section className="px-md py-lg bg-primary-container text-on-primary-container">
          <h1 className="text-headline-lg-mobile mb-md">Trouvez votre santé</h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigate('/pharmacies');
            }}
            className="relative"
          >
            <Icon
              name="search"
              className="absolute left-md top-1/2 -translate-y-1/2 text-on-surface-variant"
            />
            <input
              className="w-full pl-12 pr-md py-md bg-surface rounded-xl border-none focus:ring-2 focus:ring-secondary transition-all text-on-surface shadow-md placeholder:text-on-surface-variant"
              placeholder="Rechercher un médicament ou une pharmacie..."
              type="text"
            />
          </form>
        </section>

        {/* Quick actions */}
        <section className="px-md mt-lg grid gap-md">
          <div className="grid grid-cols-2 gap-md">
            <button
              type="button"
              onClick={() => navigate('/pharmacies')}
              className="bg-surface-container-high p-md rounded-xl flex flex-col items-start gap-sm shadow-card active:scale-95 transition-transform text-left"
            >
              <div className="p-sm bg-secondary-container rounded-lg text-on-secondary">
                <Icon name="local_pharmacy" filled />
              </div>
              <span className="text-label-md font-semibold">Pharmacies de Garde</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/carnet')}
              className="bg-surface-container-high p-md rounded-xl flex flex-col items-start gap-sm shadow-card active:scale-95 transition-transform text-left"
            >
              <div className="p-sm bg-tertiary-container rounded-lg text-on-tertiary-container">
                <Icon name="medical_services" filled />
              </div>
              <span className="text-label-md font-semibold">Mon Carnet Santé</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => navigate('/medicaments/paracetamol-500')}
            className="w-full bg-secondary p-md rounded-xl flex items-center justify-between text-on-secondary shadow-lg active:scale-[0.98] transition-transform"
          >
            <div className="flex items-center gap-md">
              <Icon name="shopping_cart" size={32} />
              <div className="text-left">
                <span className="block text-title-md font-bold">Commander</span>
                <span className="text-label-sm opacity-90">Livraison rapide de médicaments</span>
              </div>
            </div>
            <Icon name="arrow_forward_ios" size={20} />
          </button>
        </section>

        {/* Nearby pharmacies */}
        <section className="mt-xl">
          <div className="px-md flex items-center justify-between mb-md">
            <h2 className="text-title-md font-bold">Pharmacies Proches</h2>
            <Link to="/pharmacies" className="text-primary text-label-md font-medium">
              Tout voir
            </Link>
          </div>
          <div className="flex gap-md overflow-x-auto px-md pb-2 no-scrollbar snap-x">
            {nearby.map((p) => {
              const badge = statusColor(p.status);
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => navigate('/pharmacies')}
                  className="min-w-[240px] snap-start bg-surface-container rounded-xl overflow-hidden shadow-card border border-outline-variant text-left active:scale-[0.98] transition-transform"
                >
                  <div className="h-24 bg-surface-dim flex items-center justify-center">
                    <Icon name="home_health" size={40} className="text-outline" />
                  </div>
                  <div className="p-md">
                    <div className="flex justify-between items-start gap-sm">
                      <h3 className="font-bold text-body-md">{p.name}</h3>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                    </div>
                    <p className="text-label-sm text-on-surface-variant mt-xs">{p.address}</p>
                    <div className="flex items-center gap-xs mt-sm text-primary">
                      <Icon
                        name={p.travelMode === 'walk' ? 'directions_walk' : 'directions_car'}
                        size={16}
                      />
                      <span className="text-label-sm font-medium">
                        {formatDistance(p.distanceMeters)} • {p.travelMinutes} min
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Health tips */}
        <section className="mt-xl px-md mb-lg">
          <h2 className="text-title-md font-bold mb-md">Conseils Santé</h2>
          <div className="space-y-md">
            {healthTips.map((tip) => (
              <article
                key={tip.id}
                className="bg-surface-bright rounded-xl p-md border-l-4 border-secondary flex gap-md items-center shadow-card"
              >
                <div className="flex-1">
                  <h3 className="font-bold text-primary text-body-md mb-xs">{tip.title}</h3>
                  <p className="text-label-md text-on-surface-variant">{tip.body}</p>
                </div>
                <Icon name={tip.icon} size={32} className="text-secondary" />
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

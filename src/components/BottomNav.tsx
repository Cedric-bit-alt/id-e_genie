import { NavLink } from 'react-router-dom';
import { Icon } from './Icon';

interface NavItem {
  to: string;
  label: string;
  icon: string;
  end?: boolean;
}

const items: NavItem[] = [
  { to: '/', label: 'Accueil', icon: 'home', end: true },
  { to: '/pharmacies', label: 'Chercher', icon: 'search' },
  { to: '/carnet', label: 'Dossiers', icon: 'medical_services' },
  { to: '/profil', label: 'Profil', icon: 'person' },
];

export function BottomNav() {
  return (
    <nav className="sticky bottom-0 left-0 right-0 z-40 bg-surface-container-lowest border-t border-outline-variant shadow-top-nav safe-area-bottom">
      <ul className="flex items-center justify-around h-16">
        {items.map((item) => (
          <li key={item.to} className="flex-1">
            <NavLink
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-0.5 py-2 tap-highlight-transparent transition-colors ${
                  isActive ? 'text-primary' : 'text-on-surface-variant'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`px-4 py-1 rounded-full transition-colors ${
                      isActive ? 'bg-primary-container/25' : ''
                    }`}
                  >
                    <Icon name={item.icon} filled={isActive} />
                  </span>
                  <span className="text-label-sm font-medium">{item.label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

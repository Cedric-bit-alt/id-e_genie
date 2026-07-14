import { Link } from 'react-router-dom';
import { TopBar } from '../components/TopBar';
import { Icon } from '../components/Icon';

export function NotFoundScreen() {
  return (
    <>
      <TopBar />
      <main className="flex-1 flex items-center justify-center px-md">
        <div className="text-center max-w-sm">
          <Icon name="explore_off" size={56} className="text-primary" />
          <h2 className="text-headline-lg-mobile mt-md">Page introuvable</h2>
          <p className="text-on-surface-variant mt-xs">
            La ressource demandée n'existe pas ou a été déplacée.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 mt-lg px-lg py-3 rounded-xl bg-primary text-on-primary font-semibold shadow-md active:scale-95 transition-transform"
          >
            <Icon name="home" />
            Retour à l'accueil
          </Link>
        </div>
      </main>
    </>
  );
}

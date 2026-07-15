import { useNavigate } from 'react-router-dom';
import { Icon } from './Icon';

interface TopBarProps {
  location?: string;
  showBack?: boolean;
  showAvatar?: boolean;
  onBack?: () => void;
}

export function TopBar({ location = 'Abidjan', showBack = false, showAvatar = false, onBack }: TopBarProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) return onBack();
    navigate(-1);
  };

  return (
    <header className="sticky top-0 z-30 bg-surface-container-lowest safe-area-top shadow-sm">
      <div className="flex items-center justify-between px-md py-sm h-16">
        <div className="flex items-center gap-sm">
          {showBack && (
            <button
              type="button"
              onClick={handleBack}
              className="p-2 rounded-full text-primary hover:bg-surface-container-low transition-colors tap-highlight-transparent"
              aria-label="Retour"
            >
              <Icon name="arrow_back" />
            </button>
          )}
          <div className="w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden">
            <img src="/logo.png" alt="IVOIR.PHARMA" className="w-10 h-10 object-contain" />
          </div>
          <span className="text-primary font-bold text-title-md tracking-tight">IVOIR.PHARMA</span>
        </div>
        <div className="flex items-center gap-sm">
          <button
            type="button"
            className="flex items-center gap-xs text-on-surface-variant hover:bg-surface-variant/50 px-sm py-xs rounded-lg transition-colors tap-highlight-transparent"
          >
            <Icon name="location_on" size={20} className="text-primary" />
            <span className="text-label-md font-medium">{location}</span>
            {!showAvatar && <Icon name="keyboard_arrow_down" size={18} />}
          </button>
          {showAvatar && (
            <div className="w-9 h-9 rounded-full bg-primary-container flex items-center justify-center text-on-primary font-bold ring-2 ring-primary/20">
              JK
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

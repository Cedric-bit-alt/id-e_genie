import { TopBar } from '../components/TopBar';
import { Icon } from '../components/Icon';
import { healthDocuments, patient } from '../data';

const iconByCategory: Record<string, { name: string; wrapper: string }> = {
  ordonnance: { name: 'description', wrapper: 'bg-primary-container/15 text-primary' },
  analyse: { name: 'lab_research', wrapper: 'bg-tertiary-container/15 text-tertiary' },
  antecedent: { name: 'history', wrapper: 'bg-surface-container-high text-on-surface-variant' },
  vaccination: { name: 'vaccines', wrapper: 'bg-error-container/40 text-error' },
};

export function HealthRecordScreen() {
  return (
    <>
      <TopBar />
      <main className="flex-1">
        <div className="max-w-screen-md mx-auto px-md py-lg space-y-xl">
          {/* Hero: Ma Carte Santé */}
          <section className="space-y-md">
            <div>
              <h2 className="text-headline-lg-mobile text-on-surface font-semibold">
                Mon Carnet Numérique
              </h2>
              <p className="text-on-surface-variant mt-xs">
                Centralisez vos documents médicaux et accédez à votre identifiant santé sécurisé en
                un clic pour faciliter vos visites chez le pharmacien.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-2 rounded-full text-primary text-label-md">
              <Icon name="verified_user" filled size={18} />
              <span>{patient.encryption}</span>
            </div>

            <div className="bg-qr-gradient p-lg rounded-2xl text-on-primary shadow-lg relative overflow-hidden">
              <Icon
                name="medical_services"
                size={120}
                className="absolute -bottom-4 -right-4 opacity-20"
              />
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-lg gap-md">
                  <div>
                    <p className="text-label-sm uppercase tracking-widest opacity-80">
                      Ma Carte Santé
                    </p>
                    <p className="text-title-md mt-1 font-bold">{patient.fullName}</p>
                  </div>
                  <div className="w-16 h-16 bg-on-primary p-1 rounded-lg flex items-center justify-center">
                    <div className="w-full h-full grid grid-cols-4 grid-rows-4 gap-[2px]">
                      {Array.from({ length: 16 }).map((_, i) => (
                        <div
                          key={i}
                          className={`rounded-sm ${
                            [0, 3, 5, 6, 9, 10, 12, 15, 2, 8].includes(i)
                              ? 'bg-primary'
                              : 'bg-transparent'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-label-sm opacity-80">ID Patient</p>
                    <p className="text-label-md font-bold tracking-widest">{patient.patientId}</p>
                  </div>
                  <div className="bg-on-primary/20 px-3 py-1 rounded-full backdrop-blur-md">
                    <span className="text-label-sm">{patient.validity}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Documents grid */}
          <section>
            <div className="flex justify-between items-center mb-md">
              <h3 className="text-title-md text-on-surface">Documents Récents</h3>
              <button className="text-secondary text-label-md flex items-center gap-1 hover:underline">
                Voir tout <Icon name="chevron_right" size={16} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-md">
              {healthDocuments.map((doc) => {
                const style = iconByCategory[doc.category];
                const large = doc.category === 'ordonnance';
                return (
                  <button
                    type="button"
                    key={doc.id}
                    className={`text-left bg-surface-container-lowest p-md border border-outline-variant rounded-xl shadow-card transition-all hover:shadow-elevated hover:-translate-y-0.5 ${
                      large ? 'col-span-2' : ''
                    }`}
                  >
                    <div className="flex justify-between items-start mb-md">
                      <div
                        className={`w-12 h-12 rounded-lg flex items-center justify-center ${style.wrapper}`}
                      >
                        <Icon name={style.name} size={28} />
                      </div>
                      {doc.category === 'ordonnance' && (
                        <span className="bg-secondary-container text-on-secondary text-[10px] font-bold px-2 py-1 rounded uppercase">
                          OCR SCAN
                        </span>
                      )}
                    </div>
                    <h4 className="text-title-md text-on-surface">{doc.title}</h4>
                    {doc.count !== undefined && (
                      <p className="text-on-surface-variant text-label-sm mt-1">
                        {doc.count} fichiers enregistrés
                      </p>
                    )}
                    {doc.updatedAt && (
                      <p className="text-on-surface-variant text-label-sm mt-1">
                        Dernière : {doc.updatedAt}
                      </p>
                    )}
                    {large && (
                      <div className="mt-md flex -space-x-2">
                        <div className="w-8 h-8 rounded-full border-2 border-on-primary bg-surface-dim" />
                        <div className="w-8 h-8 rounded-full border-2 border-on-primary bg-surface-container-highest" />
                        <div className="w-8 h-8 rounded-full border-2 border-on-primary bg-surface-container-high" />
                      </div>
                    )}
                  </button>
                );
              })}

              <button
                type="button"
                className="col-span-2 bg-primary-container text-on-primary p-lg rounded-xl shadow-md flex items-center justify-between hover:bg-primary transition-colors"
              >
                <div className="text-left">
                  <h4 className="text-title-md">Ajouter un document</h4>
                  <p className="text-label-sm opacity-90">
                    Importer une photo ou un fichier PDF sécurisé
                  </p>
                </div>
                <span className="bg-on-primary text-primary w-12 h-12 rounded-full flex items-center justify-center shadow-lg">
                  <Icon name="add" size={28} />
                </span>
              </button>
            </div>
          </section>

          {/* Footer security */}
          <footer className="pt-lg border-t border-outline-variant flex flex-col items-center justify-center gap-xs text-center opacity-70">
            <div className="flex items-center gap-2">
              <Icon name="lock" size={16} />
              <span className="text-label-sm">
                Hébergement certifié Données de Santé (HDS)
              </span>
            </div>
            <p className="text-label-sm">© 2026 IVOIR.PHARMA S.A. Tous droits réservés.</p>
          </footer>
        </div>
      </main>
    </>
  );
}

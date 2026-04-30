import { Instagram } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-neutral-800/50 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <a href="#home" className="flex items-center gap-2.5 text-white">
          <img
            src="/Blue_and_Black_Minimalist_Brand_Logo.png"
            alt="RR-Creations"
            className="h-7 w-7 object-contain"
          />
          <span className="text-sm font-semibold tracking-tight">RR-Creations</span>
        </a>

        <div className="flex items-center gap-6">
          <a
            href="https://www.instagram.com/rrwebcreations/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 transition-colors hover:text-white"
            aria-label="Instagram"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <p className="text-xs text-neutral-500">
            &copy; {new Date().getFullYear()} RR-Creations. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}

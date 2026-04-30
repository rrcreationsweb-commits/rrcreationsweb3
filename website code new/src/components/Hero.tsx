import { ArrowDown } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-800/20 via-neutral-950 to-neutral-950" />

      <div className="relative z-10 max-w-3xl text-center">
        <img
          src="/Blue_and_Black_Minimalist_Brand_Logo.png"
          alt="RR-Creations"
          className="animate-fade-in mx-auto mb-8 h-24 w-24 object-contain"
        />

        <p className="animate-fade-in mb-6 text-sm font-medium uppercase tracking-[0.2em] text-neutral-400">
          {t.hero.tagline}
        </p>

        <h1 className="animate-fade-up text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          RR-Creations
        </h1>

        <p className="animate-fade-up mx-auto mt-4 max-w-md text-base leading-relaxed text-sky-400/80 [animation-delay:100ms]">
          {t.hero.subtitle}
        </p>

        <p className="animate-fade-up mx-auto mt-6 max-w-xl text-base leading-relaxed text-neutral-400 [animation-delay:200ms] md:text-lg">
          {t.hero.description}
        </p>

        <div className="animate-fade-up mt-10 flex flex-col items-center gap-4 [animation-delay:400ms] sm:flex-row sm:justify-center">
          <a
            href="#portfolio"
            className="rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-neutral-950 transition-all duration-300 hover:bg-neutral-200 hover:shadow-lg hover:shadow-white/10"
          >
            {t.hero.viewWork}
          </a>
          <a
            href="#contact"
            className="rounded-full border border-neutral-700 px-8 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-sky-500"
          >
            {t.hero.startProject}
          </a>
        </div>
      </div>

      <a
        href="#portfolio"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-neutral-500 transition-colors hover:text-white"
      >
        <ArrowDown className="h-5 w-5" />
      </a>
    </section>
  );
}

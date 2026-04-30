import { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useLanguage } from '../i18n/LanguageContext';

interface Project {
  id: string;
  title: string;
  description: string;
  image_url: string;
  link: string;
}

export function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    async function fetchProjects() {
      const { data } = await supabase
        .from('portfolio_projects')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) setProjects(data);
      setLoading(false);
    }
    fetchProjects();
  }, []);

  return (
    <section id="portfolio" className="px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500">
            {t.portfolio.label}
          </p>
          <h2 className="section-heading">{t.portfolio.heading}</h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Featured showcase card */}
          <article className="card-hover group relative overflow-hidden rounded-2xl border border-neutral-800/50 bg-neutral-900/50">
            <div className="aspect-[4/3] overflow-hidden relative">
              <div className="relative h-full w-full">
                <img
                  src="https://images.pexels.com/photos/884600/pexels-photo-884600.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Sample Site: Ramen Shop - Website Screenshot"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Browser frame overlay to simulate screenshot */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute inset-x-0 top-0 h-7 bg-neutral-800/90 backdrop-blur-sm flex items-center px-3 gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
                    <span className="ml-3 text-[10px] text-neutral-400 truncate">handmade-japanese-ra-47u2.bolt.host</span>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent" />
              <span className="absolute left-4 top-11 rounded-full bg-sky-500/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                {t.portfolio.showcaseTag}
              </span>
            </div>
            <div className="p-6">
              <h3 className="mb-2 text-lg font-semibold text-white">
                Sample Site: Ramen Shop
              </h3>
              <p className="text-sm leading-relaxed text-neutral-400">
                {t.portfolio.showcaseDescription}
              </p>
              <a
                href="https://handmade-japanese-ra-47u2.bolt.host"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 transition-colors hover:text-sky-300"
              >
                {t.portfolio.visitSite}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>

          {/* Database projects */}
          {loading
            ? [...Array(2)].map((_, i) => (
                <div
                  key={i}
                  className="h-80 animate-pulse rounded-2xl bg-neutral-900"
                />
              ))
            : projects.map((project) => (
                <article
                  key={project.id}
                  className="card-hover group relative overflow-hidden rounded-2xl border border-neutral-800/50 bg-neutral-900/50"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={project.image_url}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="mb-2 text-lg font-semibold text-white">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-neutral-400">
                      {project.description}
                    </p>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-neutral-300 transition-colors hover:text-white"
                      >
                        View Project
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
        </div>
      </div>
    </section>
  );
}

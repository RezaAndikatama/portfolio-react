import { useInView } from "../hooks/useInView";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

export default function Services() {
  const { ref, isInView } = useInView();
  const { language } = useLanguage();
  const t = translations[language].services;

  return (
    <section id="services" ref={ref} aria-labelledby="services-title" className="py-24 md:py-32 px-6 bg-white dark:bg-darkbg transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* BAGIAN 1: INTRO */}
        <div
          className={`grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 pb-16 md:pb-20 border-b border-gray-200 dark:border-white/10 transition-all duration-700 ease-out ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
        >
          {/* Label Kiri (3 Kolom) */}
          <div className="md:col-span-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">{t.introLabel}</span>
          </div>

          {/* Paragraf Intro Kanan (9 Kolom) */}
          <div className="md:col-span-9">
            <p id="services-title" className="font-sans text-xl sm:text-2xl md:text-[26px] font-normal leading-[1.55] tracking-tight text-gray-900 dark:text-gray-100">
              {t.introText}
            </p>
          </div>
        </div>

        {/* BAGIAN 2: KEAHLIAN / SERVICES */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 pt-16 md:pt-20">
          {/* Label Kiri (3 Kolom) */}
          <div className={`md:col-span-3 transition-all duration-700 delay-150 ease-out ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">{t.skillsLabel}</span>
          </div>

          {/* Grid 3 Kolom Keahlian di Sisi Kanan (9 Kolom) */}
          <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {t.items.map((item, index) => (
              <div
                key={item.title}
                className={`group pt-6 border-t border-gray-200 dark:border-white/15 hover:border-primary dark:hover:border-primary transition-all duration-500 ease-out ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                style={{
                  transitionDelay: isInView ? `${(index + 1) * 150}ms` : "0ms",
                }}
              >
                {/* Judul Role */}
                <h3 className="font-serif text-lg md:text-xl font-semibold text-gray-900 dark:text-white group-hover:text-primary transition-colors duration-300">{item.title}</h3>

                {/* Deskripsi */}
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.desc}</p>

                {/* Subtle Tags */}
                <div className="flex flex-wrap gap-1.5 mt-5">
                  {item.tags.map((tag) => (
                    <span key={tag} className="font-mono text-[11px] text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-white/5 px-2.5 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

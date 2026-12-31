import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "../hooks/useInView";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { SKILL_CATEGORIES } from "../data/portfolioData";
import { Icons } from "./Icons";

function FigmaIcon({ className, monochrome = false }: { className?: string; monochrome?: boolean }) {
  return (
    <svg viewBox="0 0 38 57" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M19 28.5c0-5.247 4.253-9.5 9.5-9.5S38 23.253 38 28.5 33.747 38 28.5 38 19 33.747 19 28.5z" fill={monochrome ? "currentColor" : "#1ABCFE"} />
      <path d="M0 47.5C0 42.253 4.253 38 9.5 38H19v9.5c0 5.247-4.253 9.5-9.5 9.5S0 52.747 0 47.5z" fill={monochrome ? "currentColor" : "#0ACF83"} />
      <path d="M19 0v19h9.5C33.747 19 38 14.747 38 9.5S33.747 0 28.5 0H19z" fill={monochrome ? "currentColor" : "#FF7262"} />
      <path d="M0 9.5C0 14.747 4.253 19 9.5 19H19V0H9.5C4.253 0 0 4.253 0 9.5z" fill={monochrome ? "currentColor" : "#F24E1E"} />
      <path d="M0 28.5C0 33.747 4.253 38 9.5 38H19V19H9.5C4.253 19 0 23.253 0 28.5z" fill={monochrome ? "currentColor" : "#A259FF"} />
    </svg>
  );
}

// Mapping id skill ke komponen SVG dari ./Icons
const CUSTOM_ICONS: Record<
  string,
  {
    component: (props: React.SVGProps<SVGSVGElement>) => React.JSX.Element;
    hoverColor: string;
  }
> = {
  react: { component: Icons.react, hoverColor: "text-[#61DAFB]" },
  tailwind: { component: Icons.tailwind, hoverColor: "text-[#06B6D4]" },
  github: { component: Icons.github, hoverColor: "text-gray-900 dark:text-white" },
};

const WAVE_INTERVAL = 4000;
const WAVE_STAGGER = 0.06;
const WIPE_DURATION = 0.9;
const WIPE_TIMES = [0, 0.4, 1] as number[];

export default function Skills() {
  const { ref, isInView } = useInView();
  const [waving, setWaving] = useState(false);
  const { language } = useLanguage();
  const t = translations[language].skills;

  useEffect(() => {
    const id = setInterval(() => setWaving(true), WAVE_INTERVAL);
    return () => clearInterval(id);
  }, []);

  // Gabungkan semua skill dari tiap kategori menjadi satu array datar (tanpa pengelompokan)
  const allSkills = SKILL_CATEGORIES.flatMap((category) => category.skills);

  return (
    <section id="skills" ref={ref} aria-labelledby="skills-title" className="py-20 md:py-28 lg:py-36 px-4 sm:px-6 bg-gray-100 dark:bg-[#030304] transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        {/* Header Dinamis */}
        <div className={`text-center mb-12 md:mb-16 lg:mb-20 transition-all duration-700 ease-out ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <p className="font-mono text-primary font-semibold text-xs sm:text-sm tracking-wider mb-2">{t.label}</p>
          <h2 id="skills-title" className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold uppercase text-gray-900 dark:text-white">
            {t.headingPart1} <span className="text-primary">{t.headingPart2}</span>
          </h2>
        </div>

        {/* Satu Grid Datar Tanpa Pengelompokan (3 kolom mobile, 4 tablet, 6 desktop) */}
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-4">
          {allSkills.map((skill, index) => {
            const isFigma = skill.name === "Figma";
            const customIcon = CUSTOM_ICONS[skill.id];
            const isLast = index === allSkills.length - 1;

            return (
              <div
                key={skill.id}
                className={`group flex flex-col items-center justify-center gap-2.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-cardDark/50 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_0_25px_rgba(255,107,53,0.2)] ${
                  isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: isInView ? `${index * 40}ms` : "0ms" }}
              >
                <motion.div
                  animate={
                    waving
                      ? {
                          clipPath: ["inset(0 0% 0 0)", "inset(0 100% 0 0)", "inset(0 0% 0 0)"],
                          filter: ["blur(0px)", "blur(6px)", "blur(0px)"],
                          opacity: [1, 0.3, 1],
                        }
                      : { clipPath: "inset(0 0% 0 0)", filter: "blur(0px)", opacity: 1 }
                  }
                  transition={
                    waving
                      ? {
                          clipPath: { duration: WIPE_DURATION, times: WIPE_TIMES, ease: ["easeIn", [0.16, 1, 0.3, 1]], delay: index * WAVE_STAGGER },
                          filter: { duration: WIPE_DURATION * 0.9, times: WIPE_TIMES, ease: "easeInOut", delay: index * WAVE_STAGGER },
                          opacity: { duration: WIPE_DURATION * 0.85, times: WIPE_TIMES, ease: "easeInOut", delay: index * WAVE_STAGGER },
                        }
                      : { duration: 0.3, ease: "easeOut" }
                  }
                  onAnimationComplete={() => {
                    if (waving && isLast) setWaving(false);
                  }}
                  className="relative flex items-center justify-center w-9 h-9"
                >
                  {isFigma ? (
                    <>
                      <FigmaIcon monochrome className="w-8 h-8 text-gray-900 dark:text-white absolute transition-opacity duration-300 group-hover:opacity-0" />
                      <FigmaIcon className="w-8 h-8 absolute opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    </>
                  ) : customIcon ? (
                    <>
                      <customIcon.component className="w-8 h-8 text-gray-900 dark:text-white absolute transition-opacity duration-300 group-hover:opacity-0" />
                      <customIcon.component className={`w-8 h-8 ${customIcon.hoverColor} absolute opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
                    </>
                  ) : (
                    <>
                      <i className={`${skill.icon} text-3xl text-gray-900 dark:text-white absolute transition-opacity duration-300 group-hover:opacity-0`}></i>
                      <i className={`${skill.icon} colored text-3xl absolute opacity-0 transition-opacity duration-300 group-hover:opacity-100`}></i>
                    </>
                  )}
                </motion.div>
                <span className="font-mono text-xs text-gray-600 dark:text-gray-400 text-center leading-tight">{skill.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

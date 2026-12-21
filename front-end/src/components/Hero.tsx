import { useState } from "react";
import type { IconType } from "react-icons";
import {
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaJava,
  FaLaravel,
  FaPhp,
  FaPython,
  FaReact,
  FaTheaterMasks,
} from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { RiTailwindCssFill } from "react-icons/ri";
import { BsTypescript } from "react-icons/bs";
import { DiMysql } from "react-icons/di";
import {
  SiComposer,
  SiDebian,
  SiPostgresql,
  SiRender,
  SiSupabase,
  SiVercel,
} from "react-icons/si";

type TechItem = {
  name: string;
  Icon: IconType;
  detail: string;
};

const CORE_TECHS: TechItem[] = [
  {
    name: "Laravel",
    Icon: FaLaravel,
    detail: "APIs REST, Eloquent, migrations e deploy em produção.",
  },
  {
    name: "React",
    Icon: FaReact,
    detail: "Interfaces responsivas, consumo de APIs REST e estado.",
  },
  {
    name: "PostgreSQL",
    Icon: SiPostgresql,
    detail: "Consultas SQL, transações e Supabase.",
  },
];

const MARQUEE_TECHS: TechItem[] = [
  {
    name: "PHP",
    Icon: FaPhp,
    detail: "POO, PDO, MVC puro e fundamentos de arquitetura (PHP 8+).",
  },
  {
    name: "TypeScript",
    Icon: BsTypescript,
    detail: "Tipagem de componentes, estados e contratos vindos da API.",
  },
  {
    name: "JavaScript",
    Icon: IoLogoJavascript,
    detail: "DOM, ES6+, consumo assíncrono com fetch e lógica no front.",
  },
  {
    name: "Tailwind CSS",
    Icon: RiTailwindCssFill,
    detail: "Layouts responsivos mobile-first e estilização de componentes.",
  },
  {
    name: "Python",
    Icon: FaPython,
    detail: "Scripts de automação RPA, tratamento de planilhas e dados.",
  },
  {
    name: "Playwright",
    Icon: FaTheaterMasks,
    detail: "Automações web em Python com seletores resilientes (SEI).",
  },
  {
    name: "MySQL",
    Icon: DiMysql,
    detail: "Bancos relacionais, consultas SQL e integração com PDO.",
  },
  {
    name: "Java",
    Icon: FaJava,
    detail: "POO, lógica de colisão e game loop em projetos com Swing/AWT.",
  },
  {
    name: "Composer",
    Icon: SiComposer,
    detail: "Gerenciamento de dependências e autoloading PSR-4 no PHP.",
  },
  {
    name: "Docker",
    Icon: FaDocker,
    detail: "Uso básico para subir e publicar a API Laravel em container.",
  },
  {
    name: "Debian / Linux",
    Icon: SiDebian,
    detail: "Servidor caseiro com SSH, terminal e permissões no Linux.",
  },
  {
    name: "Git",
    Icon: FaGitAlt,
    detail: "Branches, fetch/rebase, resolução de conflitos e versionamento.",
  },
  {
    name: "GitHub",
    Icon: FaGithub,
    detail: "Repositórios, histórico organizado e integração de deploy.",
  },
  {
    name: "Supabase",
    Icon: SiSupabase,
    detail: "PostgreSQL gerenciado, Session Pooler e conexão SSL.",
  },
  {
    name: "Vercel",
    Icon: SiVercel,
    detail: "Deploy contínuo de front-end React/Vite e assets estáticos.",
  },
  {
    name: "Render",
    Icon: SiRender,
    detail: "Publicação da API REST containerizada em produção.",
  },
];

function Hero() {
  const [activeTech, setActiveTech] = useState<TechItem | null>(null);

  return (
    <section className="w-full px-6 md:px-12 py-12 md:py-16">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12">
        <img
          src="/images/eu.webp"
          className="w-44 h-44 sm:w-52 sm:h-52 md:w-64 md:h-64 shrink-0 rounded-full object-cover border-2 border-[#A1C6EA]"
          alt="Foto de perfil de Maycon Chaves"
        />

        <div className="flex-1 min-w-0 w-full flex flex-col items-center md:items-start text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#DAE3E5]">
            Desenvolvedor Full-Stack
          </h1>
          <p className="mt-2 text-base sm:text-lg text-[#DAE3E5]/85">
            Construindo aplicações da interface até a lógica.
          </p>

          <h2 className="mt-5 text-lg sm:text-xl font-medium tracking-wide text-[#A1C6EA]">
            MAYCON CHAVES
          </h2>
          <p className="text-sm sm:text-base text-[#DAE3E5]/80">
            21 Anos | Santo André, São Paulo
          </p>

          {/* Prateleira 1: Stack principal fixa */}
          <div className="w-full mt-6">
            <span className="text-xs uppercase tracking-widest text-[#DAE3E5]/60">
              Stack principal
            </span>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2 w-full">
              {CORE_TECHS.map(({ name, Icon, detail }) => (
                <li
                  key={name}
                  className="flex flex-col items-center md:items-start gap-1.5 rounded-lg border border-[#A1C6EA]/25 bg-[#112240]/70 p-3.5 text-center md:text-left"
                >
                  <div className="flex items-center gap-2 text-[#A1C6EA]">
                    <Icon aria-hidden="true" className="text-2xl shrink-0" />
                    <span className="font-semibold text-[#DAE3E5]">{name}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#DAE3E5]/80">
                    {detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Prateleira 2: Carrossel + caixa fixa de detalhes */}
          <div className="w-full mt-6 min-w-0">
            <span className="text-xs uppercase tracking-widest text-[#DAE3E5]/60">
              Outras tecnologias e ferramentas
            </span>

            <div
              className="tech-marquee mt-2 py-1"
              aria-label="Outras tecnologias e ferramentas utilizadas"
            >
              <div className="tech-track">
                {/* Lista principal */}
                <ul className="tech-list flex items-center gap-5 pr-5 md:gap-7 md:pr-7">
                  {MARQUEE_TECHS.map((tech) => {
                    const isActive = activeTech?.name === tech.name;
                    const Icon = tech.Icon;
                    return (
                      <li key={tech.name} className="shrink-0">
                        <button
                          type="button"
                          onMouseEnter={() => setActiveTech(tech)}
                          onFocus={() => setActiveTech(tech)}
                          onClick={() => setActiveTech(tech)}
                          title={tech.name}
                          aria-label={tech.name}
                          aria-pressed={isActive}
                          className={`p-2 rounded-lg text-2xl md:text-3xl transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A1C6EA] ${
                            isActive
                              ? "text-[#A1C6EA] bg-[#112240] scale-110"
                              : "text-[#DAE3E5]/80 hover:text-[#A1C6EA]"
                          }`}
                        >
                          <Icon aria-hidden="true" />
                        </button>
                      </li>
                    );
                  })}
                </ul>

                {/* Cópia exata para o loop infinito */}
                <ul
                  aria-hidden="true"
                  className="tech-list tech-duplicate flex items-center gap-5 pr-5 md:gap-7 md:pr-7"
                >
                  {MARQUEE_TECHS.map((tech) => {
                    const isActive = activeTech?.name === tech.name;
                    const Icon = tech.Icon;
                    return (
                      <li key={`${tech.name}-dup`} className="shrink-0">
                        <button
                          type="button"
                          tabIndex={-1}
                          onMouseEnter={() => setActiveTech(tech)}
                          onClick={() => setActiveTech(tech)}
                          className={`p-2 rounded-lg text-2xl md:text-3xl transition-all cursor-pointer ${
                            isActive
                              ? "text-[#A1C6EA] bg-[#112240] scale-110"
                              : "text-[#DAE3E5]/80 hover:text-[#A1C6EA]"
                          }`}
                        >
                          <Icon aria-hidden="true" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            {/* Caixa fixa fora do overflow: hidden */}
            <div
              className="mt-2 min-h-[3.75rem] w-full rounded-lg border border-[#A1C6EA]/20 bg-[#112240]/60 px-4 py-2.5 text-sm text-[#DAE3E5] flex items-center justify-center md:justify-start"
              aria-live="polite"
            >
              {activeTech ? (
                <p>
                  <strong className="text-[#A1C6EA]">{activeTech.name}:</strong>{" "}
                  {activeTech.detail}
                </p>
              ) : (
                <p className="text-[#DAE3E5]/60">
                  Passe o mouse ou toque em uma tecnologia acima para ver como a
                  utilizo.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

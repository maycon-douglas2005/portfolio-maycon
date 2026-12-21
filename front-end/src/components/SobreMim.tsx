function SobreMim() {
  return (
    <section
      id="sobreMim"
      className="w-full bg-[#112240] text-[#DAE3E5] px-6 md:px-12 py-16"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-semibold text-center mb-12">
          Quem eu sou
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <ul className="flex flex-col gap-3 text-base md:text-lg">
            <li className="flex gap-2">
              <span aria-hidden="true" className="text-sky-300">
                ✓
              </span>
              <span>
                Tecnólogo em Análise e Desenvolvimento de Sistemas (concluído)
              </span>
            </li>
            <li className="flex gap-2">
              <span aria-hidden="true" className="text-sky-300">
                ✓
              </span>
              <span>
                Bacharelado em Engenharia de Software — UNINTER (cursando)
              </span>
            </li>
            <li className="flex gap-2">
              <span aria-hidden="true" className="text-sky-300">
                ✓
              </span>
              <span>
                <strong>Back-end:</strong> PHP 8+, Laravel, APIs REST, POO, MVC
                e Composer (PSR-4)
              </span>
            </li>
            <li className="flex gap-2">
              <span aria-hidden="true" className="text-sky-300">
                ✓
              </span>
              <span>
                <strong>Front-end:</strong> React, TypeScript, JavaScript, Vite,
                Tailwind CSS e Bootstrap
              </span>
            </li>
            <li className="flex gap-2">
              <span aria-hidden="true" className="text-sky-300">
                ✓
              </span>
              <span>
                <strong>Dados e BI:</strong> PostgreSQL (Supabase), MySQL, SQL
                Server, Firebird (ODBC) e Power BI (Power Query e DAX)
              </span>
            </li>
            <li className="flex gap-2">
              <span aria-hidden="true" className="text-sky-300">
                ✓
              </span>
              <span>
                <strong>Automação e linguagens:</strong> Python (Playwright,
                PyAutoGUI e openpyxl) e Java •{" "}
              </span>
            </li>
            <li className="flex gap-2">
              <span aria-hidden="true" className="text-sky-300">
                ✓
              </span>
              <span>
                <strong>DevOps e ferramentas:</strong> Docker, Git, GitHub,
                GitHub Actions, Vercel, Render e Jira Cloud
              </span>
            </li>
            <li className="flex gap-2">
              <span aria-hidden="true" className="text-sky-300">
                ✓
              </span>
              <span>
                <strong>Infraestrutura:</strong> Linux (Debian), SSH, pfSense,
                Microsoft 365 e Entra ID
              </span>
            </li>
          </ul>

          <div className="flex flex-col gap-4 text-base md:text-lg leading-relaxed">
            <p>
              Desenvolvedor Full-Stack com foco em Back-end e construção de
              soluções práticas — de APIs REST e sites institucionais a
              automações RPA e painéis analíticos.
            </p>
            <p>
              Atualmente atuo como estagiário de TI (Suporte e Infraestrutura)
              no Colégio Pentágono, onde também desenvolvo automações internas
              em Python (Playwright e PyAutoGUI) e dashboards em Power BI
              integrando planilhas e banco Firebird via ODBC.
            </p>
            <p>
              Busco oportunidade de estágio ou posição júnior em Desenvolvimento
              Back-end ou Full-Stack, com preferência em{" "}
              <strong>PHP e Laravel</strong>, aprofundando a base arquitetural
              na prática — incluindo o desenvolvimento do meu próprio
              micro-framework PHP MVC para gestão de chamados.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SobreMim;

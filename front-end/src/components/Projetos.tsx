import { useState, useEffect } from "react";
import axios_instance from "../services/api";
import type { Project } from "../types/project";

function Projetos() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");

  useEffect(() => {
    async function loadProjects() {
      try {
        const response = await axios_instance.get("/projects");
        setProjects(response.data);
      } catch (err) {
        console.error(err);
        setError("Erro ao carregar os projetos");
      } finally {
        setLoading(false);
      }
    }

    loadProjects();
  }, []);

  const filteredProjects = projects.filter((project) => {
    const term = searchTerm.toLowerCase().trim();

    return (
      project.title?.toLowerCase().includes(term) ||
      project.description?.toLowerCase().includes(term) ||
      project.stack?.toLowerCase().includes(term) ||
      project.repository?.toLowerCase().includes(term)
    );
  });

  if (loading)
    return <p className="text-center py-10">Carregando projetos...</p>;
  if (error) return <p className="text-center py-10 text-red-500">{error}</p>;

  return (
    <section
      id="meusProjetos"
      className="w-full flex flex-col items-center py-10"
    >
      <h2 className="text-5xl">Meus Projetos</h2>

      <input
        type="text"
        placeholder="Buscar por nome, tecnologia ou descrição..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="mt-6 px-4 py-2 border rounded w-full max-w-md "
      />

      {filteredProjects.length === 0 ? (
        <p className="text-center py-10 text-red-500">
          Infelizmente eu não tenho nenhum projeto com essa especificação!
        </p>
      ) : (
        filteredProjects.map((project) => (
          <article
            key={project.id}
            className="grid grid-cols-1 md:grid-cols-2 px-5 gap-4 mt-5"
          >
            <h3 className="text-2xl col-span-2 text-center ">
              {project.title}
            </h3>
            <img
              className="w-full aspect-video object-contain bg-[#0a192f]"
              src={project.img_path}
              alt={project.title}
            />
            <div className="flex flex-col gap-3">
              <p>{project.description}</p>
              <p>Stack: {project.stack}</p>

              {project.repository ? (
                <a
                  className="bg-[#15396c] text-center rounded-md py-2 px-3 font-bold w-fit"
                  href={project.repository}
                  target="_blank"
                  rel="noreferrer"
                >
                  Acessar Repositório
                </a>
              ) : (
                <p className="text-center font-bold text-gray-500  w-fit">
                  Não possui repositório
                </p>
              )}
            </div>
          </article>
        ))
      )}
    </section>
  );
}

export default Projetos;

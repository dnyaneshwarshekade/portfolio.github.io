import Tippy from "@tippyjs/react";
import Button from "components/Button";
import links from "data/links";
import { useEffect, useState } from "react";
import { BiLinkExternal } from "react-icons/bi";
import { FaGithub, FaStar, FaCodeBranch } from "react-icons/fa";
import { Section } from "types/Sections";
import { getSectionHeading, openURLInNewTab } from "utils";

// Define the type for your project
interface Project {
  name: string;
  summary: string;
  stars: number;
  forks: number;
  link: {
    github: string;
    web: string;
  };
  language?: string;
  updatedAt?: string;
}

const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('/api/github');
        
        if (!response.ok) {
          throw new Error('Failed to fetch projects');
        }

        const data = await response.json();
        
        if (data.error) {
          throw new Error(data.error);
        }

        setProjects(data);
      } catch (err: unknown) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  // Skeleton loader for projects
  const ProjectSkeleton = () => (
    <>
      {[1, 2, 3, 4, 5, 6].map((item) => (
        <div key={item} className="flex flex-col gap-4 p-5 border rounded-lg shadow-sm bg-gray-50 dark:bg-gray-800 animate-pulse">
          <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mb-4"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
          <div className="flex justify-between mt-2">
            <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
            <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
          </div>
        </div>
      ))}
    </>
  );

  return (
    <div id={Section.Projects} className="p-4 md:p-6">
      <div className="mb-8">
        {getSectionHeading(Section.Projects)}
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          Explore some of my featured projects and open-source contributions.
        </p>
      </div>

      {error && (
        <div className="p-4 mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-red-600 dark:text-red-400 font-medium">Error: {error}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <ProjectSkeleton />
        ) : (
          projects.map((project, index) => (
            <div 
              key={index} 
              className="group flex flex-col gap-4 p-6 border-2 dark:border-gray-700 rounded-2xl shadow-lg 
                        bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 backdrop-blur-sm 
                        transition-all duration-300 hover:shadow-2xl hover:shadow-orange-200/50 dark:hover:shadow-orange-900/30
                        hover:border-orange-400 dark:hover:border-orange-600 hover:-translate-y-1
                        relative overflow-hidden"
            >
              {/* Decorative gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-blue-500/0 group-hover:from-orange-500/5 group-hover:to-blue-500/5 transition-all duration-300 pointer-events-none"></div>
              <div className="flex flex-col h-full relative z-10">
                <a 
                  href={project.link.github} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-xl font-bold hover:text-orange-500 dark:hover:text-orange-400 transition-colors duration-200 mb-2 group-hover:scale-105 transform inline-block"
                >
                  {project.name}
                </a>

                {project.language && (
                  <span className="inline-block px-2 py-1 text-xs font-semibold bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-full mb-3 w-fit">
                    {project.language}
                  </span>
                )}

                <p className="prose prose-sm prose-neutral dark:prose-invert mt-2 flex-grow line-clamp-3 min-h-[60px] text-gray-600 dark:text-gray-300">
                  {project.summary}
                </p>

                <div className="flex items-center gap-4 mt-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                    <FaStar className="text-yellow-500 dark:text-yellow-400" />
                    <span className="font-semibold">{project.stars}</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <FaCodeBranch className="text-blue-500 dark:text-blue-400" />
                    <span className="font-semibold">{project.forks}</span>
                  </div>
                </div>

                {project.link && (
                  <div className="mt-4 flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                    {project.link.web && (
                      <Tippy content="Visit Website" placement="bottom">
                        <a 
                          href={project.link.web} 
                          target="_blank" 
                          rel="noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg"
                        >
                          <BiLinkExternal fontSize={18} />
                          <span className="text-sm font-semibold">Live</span>
                        </a>
                      </Tippy>
                    )}

                    {project.link.github && (
                      <Tippy content="View Source Code" placement="bottom">
                        <a 
                          href={project.link.github} 
                          target="_blank" 
                          rel="noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-gray-800 dark:bg-gray-700 text-white rounded-lg hover:bg-gray-900 dark:hover:bg-gray-600 transition-all duration-200 transform hover:scale-105 shadow-md hover:shadow-lg"
                        >
                          <FaGithub fontSize={18} />
                          <span className="text-sm font-semibold">Code</span>
                        </a>
                      </Tippy>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {!loading && projects.length > 0 && (
        <div className="flex justify-center mt-10">
          <Button 
            icon={FaGithub} 
            className="px-6 py-2.5 bg-gradient-to-r  text-white  shadow-md hover:shadow-lg transition-all duration-300" 
            onClick={() => openURLInNewTab(links.github)}
          >
            View All Projects on GitHub
          </Button>
        </div>
      )}
    </div>
  );
};

export default Projects;

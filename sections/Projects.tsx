import Tippy from "@tippyjs/react";
import axios from "axios";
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
}

const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get('https://api.github.com/users/dnyaneshwarshekade/repos', {
          headers: {
            'Authorization': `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`
          }
        });

        const formattedProjects = response.data
          .filter((repo: any) => repo.stargazers_count > 0)
          .map((repo: any) => ({
            name: repo.name,
            summary: repo.description || 'No description available',
            stars: repo.stargazers_count,
            forks: repo.forks_count,
            link: {
              github: repo.html_url,
              web: repo.homepage || '',
            },
          }));

        setProjects(formattedProjects);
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
              className="flex flex-col gap-4 p-5 border dark:border-gray-700 rounded-xl shadow-sm 
                        bg-white dark:bg-gray-800/50 backdrop-blur-sm 
                        transition-all duration-300 hover:shadow-md hover:shadow-orange-200 dark:hover:shadow-orange-900/30
                        hover:border-orange-300 dark:hover:border-orange-700"
            >
              <div className="flex flex-col h-full">
                <a 
                  href={project.link.github} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-lg font-bold hover:text-orange-500 dark:hover:text-orange-400 transition-colors duration-200"
                >
                  {project.name}
                </a>

                <p className="prose prose-sm prose-neutral dark:prose-invert mt-2 flex-grow line-clamp-2 h-10 overflow-hidden">
                  {project.summary}
                </p>

                <div className="flex items-center gap-4 mt-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-1">
                    <FaStar className="text-yellow-500" />
                    <span>{project.stars}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FaCodeBranch className="text-blue-500" />
                    <span>{project.forks}</span>
                  </div>
                </div>

                {project.link && (
                  <div className="mt-4 flex gap-4">
                    {project.link.web && (
                      <Tippy content="Visit Website" placement="bottom">
                        <a 
                          href={project.link.web} 
                          target="_blank" 
                          rel="noreferrer"
                          className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors duration-200"
                        >
                          <BiLinkExternal className="text-gray-700 dark:text-gray-300" fontSize={20} />
                        </a>
                      </Tippy>
                    )}

                    {project.link.github && (
                      <Tippy content="View Source Code" placement="bottom">
                        <a 
                          href={project.link.github} 
                          target="_blank" 
                          rel="noreferrer"
                          className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors duration-200"
                        >
                          <FaGithub className="text-gray-700 dark:text-gray-300" fontSize={20} />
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
            className="px-6 py-2.5 bg-gradient-to-r from-gray-700 to-gray-800 hover:from-gray-800 hover:to-gray-900 text-white rounded-full shadow-md hover:shadow-lg transition-all duration-300" 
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

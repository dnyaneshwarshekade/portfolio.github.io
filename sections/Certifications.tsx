import certificationsList from "data/certifications";
import { FiExternalLink } from "react-icons/fi";
import { IoMdRibbon } from "react-icons/io";
import { Section } from "types/Sections";
import { getSectionHeading } from "utils";
import Button from "components/Button";

const Certifications = () => {
  return (
    <section id={Section.Certifications} className="py-8">
      {getSectionHeading(Section.Certifications)}
      
      <p className="text-gray-500 dark:text-gray-400 text-center text-sm mb-6">
        Professional qualifications and certifications that validate my expertise
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {certificationsList.map((certification) => (
          <div 
            key={certification.id} 
            className="bg-white dark:bg-gray-800 rounded-md shadow-sm hover:shadow transition-all duration-200 p-3 border border-gray-100 dark:border-gray-700 hover:border-orange-300 dark:hover:border-orange-500 group"
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center gap-2 mb-1">
                <IoMdRibbon className="text-orange-500 text-sm flex-shrink-0" />
                <h5 className="font-medium text-sm group-hover:text-orange-500 transition-colors truncate">
                  {certification.title}
                </h5>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 text-xs truncate mb-1">{certification.issuer}</p>
              
              {certification.subtitle && (
                <p className="text-gray-500 dark:text-gray-400 text-xs mb-1 truncate">{certification.subtitle}</p>
              )}
              
              {certification.grade && (
                <p className="text-gray-500 dark:text-gray-400 text-xs mb-1 italic">{certification.grade}</p>
              )}
              
              <div className="mt-auto pt-2">
                <a 
                  href={certification.certificateLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center text-xs text-orange-500 hover:text-orange-600 font-medium"
                >
                  <span>View</span>
                  <FiExternalLink className="ml-1 text-xs" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
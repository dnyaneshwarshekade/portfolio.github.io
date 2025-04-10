import certificationsList from "data/certifications";
import { FiExternalLink } from "react-icons/fi";
import { IoMdRibbon } from "react-icons/io"; // Changed to ribbon icon
import { Section } from "types/Sections";
import { getSectionHeading } from "utils";
import Button from "components/Button";

const Certifications = () => (
  <div id={Section.Certifications}>
    {getSectionHeading(Section.Certifications)}

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {certificationsList.map((certification) => (
        <div 
          key={certification.id} 
          className="bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200 dark:border-gray-700 hover:border-orange-300 dark:hover:border-orange-500 group"
        >
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-2 mb-3">
              <IoMdRibbon className="text-orange-500 text-xl flex-shrink-0" />
              <h5 className="font-bold text-lg group-hover:text-orange-500 transition-colors">
                {certification.title}
              </h5>
            </div>
            <p className="text-gray-600 dark:text-gray-200 mb-1">{certification.issuer}</p>
            <p className="text-gray-500 dark:text-gray-300 text-sm mb-4">{certification.grade}</p>
            
            <div className="mt-auto">
              <Button 
                href={certification.certificateLink}
                target="_blank"
                rel="noopener noreferrer"
                as="a"
                icon={FiExternalLink}
                className="w-full"
              >
                View Certificate
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Certifications;
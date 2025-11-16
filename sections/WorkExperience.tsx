import Tippy from "@tippyjs/react";
import clsx from "clsx";
import Image from "next/image";
import { useState } from "react";
import { FaLocationArrow, FaBriefcase } from "react-icons/fa";
import { MdMoreHoriz } from "react-icons/md";
import { Section } from "types/Sections";
import { getSectionHeading } from "utils";
import workExperiencesData from "public/data/workExperience.json";

const DISPLAY_COUNT = 3;

type WorkExperience = {
  id: number;
  logo: string;
  name: string;
  period: { start: string; end: string };
  position: string;
  location: string;
  summary: string;
  keyFocus: string[];
};

const workExperiences: WorkExperience[] = workExperiencesData as WorkExperience[];

type Props = {
  data: WorkExperience;
  isFirst: boolean;
  isLast: boolean;
};

const WorkExperience: React.FC<Props> = ({ data, isFirst, isLast }) => {
  const [showSummary, setShowSummary] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="flex group">
      <div
        className={clsx("ml-1 w-1 flex-shrink-0 bg-neutral-500/25 dark:bg-neutral-700/50", {
          "rounded-t": isFirst,
          "rounded-b": isLast,
        })}
      />
      <div className="-ml-2 mt-8 flex-shrink-0 relative w-3 h-3 rounded-full shadow-lg bg-orange-500/80 dark:bg-orange-400/80 group-hover:w-6 transition-[width]" />
      <div className="mt-5 ml-8 grid gap-2 pb-2">
        <div className="relative w-[100px] h-10 overflow-hidden rounded-md">
          <Image src={data.logo} alt={data.name} width={100} height={40} className="object-contain bg-white p-1" />
        </div>
        <div>
          <h3
            className={`text-base font-bold transition-colors ${
              isHovered ? 'text-orange-600 dark:text-orange-500' : 'text-black dark:text-white'
            }`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {data.name}{" "}
            <span className="text-xs dark:text-gray-400">
              ({data.period.start} - {data.period.end})
            </span>
          </h3>
          <h4 className="text-gray-700 dark:text-gray-300 flex items-center gap-2">
            <FaBriefcase className="text-sm text-orange-500 dark:text-orange-400" />
            {data.position}
          </h4>
        </div>
        <h5 className="my-1 flex gap-2 items-center text-xs text-gray-600 dark:text-gray-400">
          <FaLocationArrow className="text-orange-500 dark:text-orange-400" />
          <span>{data.location}</span>
        </h5>
        
        {showSummary && (
          <div className="bg-white dark:bg-gray-800/30 p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 prose prose-sm prose-neutral dark:prose-invert whitespace-pre-line">
            {data.summary}
          </div>
        )}

        <button 
          onClick={() => setShowSummary(!showSummary)} 
          className="text-orange-500 dark:text-orange-400 text-sm font-medium flex items-center gap-2 w-fit hover:text-orange-600 dark:hover:text-orange-500 transition-colors"
        >
          {showSummary ? "Read Less" : "Read More"}
        </button>

        <div className="mt-2 flex flex-wrap gap-2">
          {data.keyFocus.map((skill, i) => (
            <span 
              key={i} 
              className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-700 dark:text-gray-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const WorkExperienceTimeline = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <div id={Section.WorkExperience}>
      {getSectionHeading(Section.WorkExperience)}

      <div className="flex flex-col">
        {workExperiences
          .filter((_, index) => (showMore ? true : index < DISPLAY_COUNT))
          .map((data, index) => (
            <WorkExperience 
              key={data.id} 
              data={data} 
              isFirst={index === 0} 
              isLast={showMore ? index === workExperiences.length - 1 : index === DISPLAY_COUNT - 1}
            />
          ))}
      </div>

      {!showMore && (
        <Tippy content={`Show ${workExperiences.length - DISPLAY_COUNT} More`} placement="right">
          <div className="inline-block ml-8 p-2 cursor-pointer" onClick={() => setShowMore(true)}>
            <MdMoreHoriz size="24" className="text-orange-500 dark:text-orange-400" />
          </div>
        </Tippy>
      )}
    </div>
  );
};

export default WorkExperienceTimeline;

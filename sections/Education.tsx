import Tippy from "@tippyjs/react";
import clsx from "clsx";
import Image from "next/image";
import { useState } from "react";
import { FaLocationArrow, FaGraduationCap } from "react-icons/fa";
import { MdMoreHoriz } from "react-icons/md";
import { Section } from "types/Sections";
import { getSectionHeading } from "utils";
import { motion } from "framer-motion";

const DISPLAY_COUNT = 4;

type Education = {
  id: number;
  logo: string;
  institution: string;
  degree: string;
  study: string;
  location: string;
  period: { start: string; end: string };
  website: string;
};

const education: Education[] = [
  {
    id: 1,
    logo: "/images/education/udcs.jpg",
    institution: "Department of Computer Science, University of Mumbai",
    degree: "Master of Science (M.Sc)",
    study: "Computer Science",
    location: "Santacruz, Mumbai",
    period: { start: "2021", end: "2024" },
    website: "https://udcs.mu.ac.in/",
  },
  {
    id: 2,
    logo: "/images/education/acharya.jpg",
    institution: "N. G. Acharya & D. K. Marathe College",
    degree: "Bachelor of Science (B.Sc)",
    study: "Computer Science",
    location: "Chembur, Mumbai",
    period: { start: "2018", end: "2021" },
    website: "https://acharyamarathecollege.in/",
  },
  {
    id: 3,
    logo: "/images/education/ycm.jpg",
    institution: "YCMOU - Digital University",
    degree: "Bachelor of Arts",
    study: "Literature and History",
    location: "Mumbai",
    period: { start: "2017", end: "2020" },
    website: "https://ycmou.digitaluniversity.ac/",
  },
  {
    id: 4,
    logo: "/images/education/siws.jpg",
    institution: "SIWS College",
    degree: "Higher Secondary Certificate (H.S.C)",
    study: "Science",
    location: "Wadala, Mumbai",
    period: { start: "2017", end: "2017" },
    website: "https://siwscollege.edu.in/",
  },
];

type Props = {
  data: Education;
  isFirst: boolean;
  isLast: boolean;
  index: number;
};

const Education: React.FC<Props> = ({ data, isFirst, isLast, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div 
      className="flex group"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      whileHover={{ scale: 1.02 }}
    >
      <div
        className={clsx("ml-1 w-1 flex-shrink-0 bg-gradient-to-b from-orange-400 to-orange-600", {
          "rounded-t": isFirst,
          "rounded-b": isLast,
        })}
      />
      <motion.div 
        className="-ml-2 mt-8 flex-shrink-0 relative w-3 h-3 rounded-full shadow-lg bg-orange-500 dark:bg-orange-400 group-hover:w-6 transition-[width]"
        whileHover={{ scale: 1.5 }}
        transition={{ type: "spring", stiffness: 300 }}
      />
      <div className="mt-5 ml-8 grid gap-2 pb-6 w-full">
        <motion.div 
          className="relative w-12 h-12 overflow-hidden rounded-full shadow-md border-2 border-orange-200 dark:border-orange-900/50"
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          <Image 
            src={data.logo} 
            width={48} 
            height={48} 
            alt={data.institution} 
            className="object-cover" 
          />
        </motion.div>
        
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <motion.h3
            className={`text-base font-bold transition-colors flex items-center gap-2`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            whileHover={{ color: "#f97316" }}
          >
            <FaGraduationCap className="text-orange-500" />
            <a 
              href={data.website} 
              target="_blank" 
              rel="noopener noreferrer" 
              className={`hover:text-orange-600 dark:hover:text-orange-500 ${
                isHovered ? 'text-orange-600 dark:text-orange-500' : ''
              }`}
            >
              {data.institution}
            </a>
            <motion.span 
              className="text-xs px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-200 rounded-full"
              whileHover={{ scale: 1.05 }}
            >
              {data.period.start} - {data.period.end}
            </motion.span>
          </motion.h3>
        </div>
        
        <motion.h4 
          className="text-gray-700 dark:text-gray-300 font-medium bg-gray-50 dark:bg-gray-800/50 px-3 py-1 rounded-lg w-fit"
          whileHover={{ backgroundColor: "#ffedd5", color: "#ea580c" }}
        >
          {data.degree}, {data.study}
        </motion.h4>
        
        <motion.h5 
          className="my-1 flex gap-2 items-center text-xs bg-gray-100 dark:bg-gray-800/50 w-fit px-3 py-1 rounded-full"
          whileHover={{ backgroundColor: "#fff7ed", color: "#f97316" }}
        >
          <FaLocationArrow className="text-orange-500 dark:text-orange-400" />
          <span>{data.location}</span>
        </motion.h5>
        
        <motion.div 
          className="w-full h-0.5 bg-gradient-to-r from-transparent via-orange-200 dark:via-orange-900/30 to-transparent mt-2"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
      </div>
    </motion.div>
  );
};

const EducationTimeline = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <motion.div 
      id={Section.Education}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {getSectionHeading(Section.Education)}
      </motion.div>

      <div className="flex flex-col">
        {education
          .filter((_, index) => (showMore ? true : index < DISPLAY_COUNT))
          .map((data, index) => (
            <Education 
              key={data.id} 
              data={data} 
              isFirst={index === 0} 
              isLast={showMore ? index === education.length - 1 : index === DISPLAY_COUNT - 1} 
              index={index}
            />
          ))}
      </div>

      {!showMore && education.length > DISPLAY_COUNT && (
        <Tippy content={`Show ${education.length - DISPLAY_COUNT} More`} placement="right">
          <motion.div 
            className="inline-block ml-8 p-2 cursor-pointer bg-orange-50 dark:bg-orange-900/20 rounded-full"
            onClick={() => setShowMore(true)}
            whileHover={{ scale: 1.2, backgroundColor: "#fed7aa" }}
            whileTap={{ scale: 0.9 }}
          >
            <MdMoreHoriz size="24" className="text-orange-500 dark:text-orange-400" />
          </motion.div>
        </Tippy>
      )}
    </motion.div>
  );
};

export default EducationTimeline;
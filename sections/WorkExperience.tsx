import Tippy from "@tippyjs/react";
import clsx from "clsx";
import Image from "next/image";
import { useState } from "react";
import { FaLocationArrow, FaBriefcase } from "react-icons/fa";
import { MdMoreHoriz } from "react-icons/md";
import { Section } from "types/Sections";
import { getSectionHeading } from "utils";
import { motion } from "framer-motion";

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

const workExperiences: WorkExperience[] = [
  {
    id: 1,
    logo: "/images/work-experience/softaculous.png",
    name: "Softaculous Limited",
    period: { start: "Feb 2024", end: "Present" },
    position: "Linux Support Engineer",
    location: "Kamla Mills, Lower Parel",
    summary: `
      - Administered the Virtualizor control panel, effectively managing and deploying virtual machines using KVM, Xen, OpenVZ, and LXC. Oversaw complete VM lifecycle management including creation, configuration, and monitoring.
      - Led the implementation and management of the Webuzo control panel, streamlining server administration and application deployment. Used Softaculous for seamless one-click installation and ongoing application maintenance.
      - Configured and optimized Apache and Nginx web servers to improve performance, ensure high availability, and address troubleshooting needs for a wide range of server environments.
      - Administered MySQL and MariaDB databases, focusing on database creation, user access management, and performance tuning to support application efficiency.
      - Developed and maintained automation scripts and custom server functionality using PHP, Python, and Bash scripting to enhance server automation and operational workflows.
      - Configured and administered email services using Exim and Postfix, while managing IMAP/POP3 services with Dovecot and Courier.
      - Implemented SSL/TLS encryption protocols to secure communications and managed system-level firewalls for strong security postures.
      - Managed backup and restore operations for critical applications, databases, and server configurations for disaster recovery and data protection.
      - Managed Linux environments using RPM/YUM (CentOS) and APT (Ubuntu) for system stability and efficient software updates.
      - Configured and managed DNS services with BIND, overseeing domain name resolution and ensuring uptime for key web services.
    `,
    keyFocus: [
      "Virtualizor",
      "Webuzo",
      "Apache",
      "Nginx",
      "MySQL",
      "MariaDB",
      "AWS Services",
      "Bash Scripting",
      "Python",
      "Linux Administration",
      "DNS Management",
    ],
  },
  {
    id: 2,
    logo: "/images/work-experience/Reliance.svg",
    name: "Reliance Industries Limited",
    period: { start: "Jan 2023", end: "Jan 2024" },
    position: "System Engineer",
    location: "Reliance Corporate Park, Ghansoli",
    summary: `
      - Managed and resolved desktop-related issues via remote access in a large-scale enterprise environment.
      - Installed and configured whitelist applications within the Reliance network, ensuring smooth application deployment.
      - Provided and managed access to specific websites through Active Directory, maintaining network security and compliance.
      - Applied and maintained Windows patches, keeping systems up-to-date and secure.
      - Tested and implemented virtualization solutions using Accops and Citrix desktop environments, optimizing remote work capabilities.
      - Handled Data Loss Prevention (DLP) issues, ensuring data protection and security standards.
      - Troubleshot Office 365 and Office 2019 issues, including migrating users to Azure licenses, enhancing productivity.
      - Integrated and deployed Linux Ubuntu within the Reliance network, improving system performance and flexibility.
    `,
    keyFocus: [
      "Remote Desktop Support",
      "Windows Administration",
      "Active Directory",
      "Virtualization (Accops, Citrix)",
      "Data Loss Prevention (DLP)",
      "Office 365",
      "Azure",
      "Linux Administration",
    ],
  },
  // Your work experience data
];

type Props = {
  data: WorkExperience;
  isFirst: boolean;
  isLast: boolean;
  index: number;
};

const WorkExperience: React.FC<Props> = ({ data, isFirst, isLast, index }) => {
  const [showSummary, setShowSummary] = useState(false);

  return (
    <motion.div 
      className="flex group"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      whileHover={{ scale: 1.02 }}
    >
      <div className={clsx("ml-1 w-1 flex-shrink-0 bg-gradient-to-b from-orange-400 to-orange-600", { "rounded-t": isFirst, "rounded-b": isLast })} />

      <motion.div 
        className="-ml-2 mt-8 flex-shrink-0 relative w-3 h-3 rounded-full shadow-lg bg-orange-500 dark:bg-orange-400 group-hover:w-6 transition-[width]"
        whileHover={{ scale: 1.5 }}
        transition={{ type: "spring", stiffness: 300 }}
      />

      <div className="mt-5 ml-8 grid gap-2 pb-6 w-full">
        <motion.div 
          className="relative w-[100px] h-10 overflow-hidden rounded-md shadow-md"
          whileHover={{ scale: 1.05 }}
        >
          <Image src={data.logo} alt={data.name} width={100} height={40} className="object-contain bg-white p-1" />
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <motion.h3 
            className="text-base font-bold flex items-center gap-2"
            whileHover={{ color: "#f97316" }}
          >
            <span>{data.name}</span>
            <span className="text-xs px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-800 dark:text-orange-200 rounded-full">
              {data.period.start} - {data.period.end}
            </span>
          </motion.h3>
          <motion.h4 
            className="font-medium text-orange-600 dark:text-orange-400 flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            <FaBriefcase className="text-sm" />
            {data.position}
          </motion.h4>
        </div>

        <motion.h5 
          className="my-1 flex gap-2 items-center text-xs bg-gray-100 dark:bg-gray-800/50 w-fit px-3 py-1 rounded-full"
          whileHover={{ backgroundColor: "#fff7ed", color: "#ea580c" }}
        >
          <FaLocationArrow className="text-orange-500" />
          <span>{data.location}</span>
        </motion.h5>

        <motion.div 
          className="bg-white dark:bg-gray-800/30 p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700"
          initial={{ height: showSummary ? "auto" : "0", opacity: showSummary ? 1 : 0 }}
          animate={{ height: showSummary ? "auto" : "0", opacity: showSummary ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {showSummary && (
            <div className="prose prose-sm prose-neutral dark:prose-invert whitespace-pre-line">
              {data.summary}
            </div>
          )}
        </motion.div>

        <motion.button 
          onClick={() => setShowSummary(!showSummary)} 
          className="text-orange-500 text-sm font-medium flex items-center gap-2 w-fit hover:bg-orange-50 dark:hover:bg-orange-900/20 px-3 py-1 rounded-full transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {showSummary ? "Read Less" : "Read More"}
        </motion.button>

        <motion.div 
          className="mt-2 flex flex-wrap gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {data.keyFocus.map((skill, i) => (
            <motion.span 
              key={i} 
              className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-700 dark:text-gray-300"
              whileHover={{ backgroundColor: "#f97316", color: "white" }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
            >
              {skill}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

const WorkExperienceTimeline = () => {
  const [showMore, setShowMore] = useState(workExperiences.length > DISPLAY_COUNT ? false : true);

  return (
    <motion.div 
      id={Section.WorkExperience}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {getSectionHeading(Section.WorkExperience)}
      </motion.div>

      <div className="flex flex-col">
        {workExperiences
          .filter((_, index) => (showMore ? true : index < DISPLAY_COUNT))
          .map((data, index) => (
            <WorkExperience 
              key={data.id} 
              data={data} 
              isFirst={index === 0} 
              isLast={showMore ? index === workExperiences.length - 1 : index === DISPLAY_COUNT - 1}
              index={index}
            />
          ))}
      </div>

      {!showMore && (
        <Tippy content={`Show ${workExperiences.length - DISPLAY_COUNT} More`} placement="right">
          <motion.div 
            className="inline-block ml-8 p-2 cursor-pointer bg-orange-50 dark:bg-orange-900/20 rounded-full"
            onClick={() => setShowMore(true)}
            whileHover={{ scale: 1.2, backgroundColor: "#fed7aa" }}
            whileTap={{ scale: 0.9 }}
          >
            <MdMoreHoriz size="24" className="text-orange-500" />
          </motion.div>
        </Tippy>
      )}
    </motion.div>
  );
};

export default WorkExperienceTimeline;

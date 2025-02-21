import Tippy from "@tippyjs/react";
import clsx from "clsx";
import links from "data/links";
import type { IconType } from "react-icons";
import { FaDev, FaDribbble, FaFacebookF, FaGithubAlt, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";

type Profile = {
  title: string;
  icon: IconType;
  link: string;
  className: string;
};

const profiles: Profile[] = [
  {
    title: "Instagram",
    icon: FaInstagram,
    link: links.instagram,
    className: "bg-pink-500 hover:bg-pink-600",
  },
  {
    title: "LinkedIn",
    icon: FaLinkedinIn,
    link: links.linkedin,
    className: "bg-blue-600 hover:bg-blue-700",
  },
  {
    title: "Twitter",
    icon: FaTwitter,
    link: links.twitter,
    className: "bg-blue-400 hover:bg-blue-500",
  },
  {
    title: "GitHub",
    icon: FaGithubAlt,
    link: links.github,
    className: "bg-gray-800 hover:bg-gray-900",
  },
  {
    title: "Dribbble",
    icon: FaDribbble,
    link: links.dribbble,
    className: "bg-pink-400 hover:bg-pink-500",
  },
  {
    title: "DEV Community",
    icon: FaDev,
    link: links.dev,
    className: "bg-gray-900 hover:bg-gray-700",
  },
  {
    title: "Facebook",
    icon: FaFacebookF,
    link: links.facebook,
    className: "bg-blue-700 hover:bg-blue-800",
  },
];

const Profiles: React.FC = () => (
  <div className="mt-8 w-full max-w-4xl mx-auto">
    <h2 className="text-xl sm:text-2xl font-semibold text-center text-gray-800 dark:text-gray-200 mb-6">
      Connect with me
    </h2>

    {/* Responsive Layout: Horizontal on Desktop, Vertical on Mobile */}
    <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:flex-row">
      {profiles.map(({ title, link, icon: Icon, className }, index) => (
        <Tippy key={title} content={title} placement="bottom">
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className={clsx(
              "flex items-center space-x-3 px-4 py-2 rounded-full text-white shadow-md transition-all duration-300 hover:scale-105",
              className
            )}
            style={{ animationDelay: `${index * 0.2 + 1}s` }}
          >
            <Icon size={24} />
            <span className="hidden sm:inline-block text-sm">{title}</span>
          </a>
        </Tippy>
      ))}
    </div>
  </div>
);

export default Profiles;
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
    className: "bg-pink-500",
  },
  {
    title: "LinkedIn",
    icon: FaLinkedinIn,
    link: links.linkedin,
    className: "bg-blue-600",
  },
  {
    title: "Twitter",
    icon: FaTwitter,
    link: links.twitter,
    className: "bg-blue-400",
  },
  {
    title: "GitHub",
    icon: FaGithubAlt,
    link: links.github,
    className: "bg-gray-800",
  },
  {
    title: "Dribbble",
    icon: FaDribbble,
    link: links.dribbble,
    className: "bg-pink-400",
  },
  {
    title: "DEV Community",
    icon: FaDev,
    link: links.dev,
    className: "bg-gray-900",
  },
  {
    title: "Facebook",
    icon: FaFacebookF,
    link: links.facebook,
    className: "bg-blue-700",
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
          <div className="flex" style={{ animationDelay: `${index * 0.2 + 1}s` }}>
            <div className="relative cursor-pointer transition-all duration-300">
              <a
                href={link}
                target="_blank"
                rel="noreferrer"
                className={clsx(
                  "relative z-10 flex items-center space-x-2 px-4 py-2 rounded-sm text-white top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1",
                  className
                )}
              >
                <Icon size={20} />
                <span className="hidden sm:inline-block text-sm font-bold">{title}</span>
              </a>
              <div className={`w-full h-full rounded-sm absolute top-1 left-1 border-2 ${className.replace('bg-', 'border-')}`} />
            </div>
          </div>
        </Tippy>
      ))}
    </div>
  </div>
);

export default Profiles;
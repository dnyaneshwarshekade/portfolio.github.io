import Tippy from "@tippyjs/react";
import clsx from "clsx";
import links from "data/links";
import type { IconType } from "react-icons";
import { FaDev, FaDribbble, FaFacebookF, FaGithubAlt, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { BiLinkExternal } from "react-icons/bi";

type ButtonProps = {
  icon?: React.ComponentType<{ size?: number }>;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  as?: string;
  download?: string;
  children: React.ReactNode;
};

const Button: React.FC<ButtonProps> = ({
  onClick,
  children,
  className,
  disabled = false,
  icon: Icon,
  href,
  target,
  rel,
  as,
  download,
}) => {
  const handleClick = () => {
    if (!disabled && onClick) {
      onClick();
    }
    
    if (!disabled && href) {
      if (target === '_blank') {
        window.open(href, '_blank', rel ? `${rel}` : 'noreferrer');
      } else {
        window.location.href = href;
      }
    }
  };

  const ButtonContent = () => (
    <>
      {Icon && <Icon size={16} />}
      <span className="font-bold">{children}</span>
    </>
  );

  // Render as an anchor tag if 'as' prop is 'a'
  if (as === 'a' && href) {
    return (
      <div className={clsx("flex", className)}>
        <a
          href={href}
          download={download}
          className={clsx("relative cursor-pointer transition-all duration-300", { 
            "cursor-not-allowed opacity-75": disabled 
          })}
          onClick={onClick}
          target={target}
          rel={rel}
        >
          <div
            className={clsx(
              "relative rounded-sm px-8 py-2.5 flex gap-2.5 items-center justify-center bg-neutral-900 dark:bg-neutral-50 text-neutral-50 dark:text-neutral-900 top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1",
              { "hover:top-0 hover:left-0 active:top-0 active:left-0": disabled }
            )}
          >
            <ButtonContent />
          </div>

          <div className="w-full h-full rounded-sm absolute top-1 left-1 border-2 border-neutral-900 dark:border-neutral-50" />
        </a>
      </div>
    );
  }
  
  // Default rendering as a div
  return (
    <div className={clsx("flex", className)}>
      <div
        className={clsx("relative cursor-pointer transition-all duration-300", { 
          "cursor-not-allowed opacity-75": disabled 
        })}
        onClick={handleClick}
      >
        <div
          className={clsx(
            "relative rounded-sm px-8 py-2.5 flex gap-2.5 items-center justify-center bg-neutral-900 dark:bg-neutral-50 text-neutral-50 dark:text-neutral-900 top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1",
            { "hover:top-0 hover:left-0 active:top-0 active:left-0": disabled }
          )}
        >
          <ButtonContent />
        </div>

        <div className="w-full h-full rounded-sm absolute top-1 left-1 border-2 border-neutral-900 dark:border-neutral-50" />
      </div>
    </div>
  );
};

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

    {/* Social Links - Styled with Button UI */}
    <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
      {profiles.map(({ title, link, icon: Icon, className }, index) => (
        <Tippy key={title} content={title} placement="bottom">
          <div className="relative cursor-pointer transition-all duration-300" style={{ animationDelay: `${index * 0.2 + 1}s` }}>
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
            <div 
              className={`w-full h-full rounded-sm absolute top-1 left-1 border-2 ${className.replace('bg-', 'border-')}`} 
            />
          </div>
        </Tippy>
      ))}
    </div>

    {/* View Portfolio Button with 3D Effect */}
    <div className="mt-8 flex justify-center">
      <Button
        icon={BiLinkExternal}
        href="/portfolio"
        className="mx-auto"
      >
        View My Portfolio
      </Button>
    </div>
  </div>
);

export default Profiles;
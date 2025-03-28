import clsx from "clsx";
import type { IconType } from "react-icons";
import { BiLinkExternal } from "react-icons/bi";

type Props = {
  icon?: IconType;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  as?: string;
  download?: string;
};

const Button: React.FC<React.PropsWithChildren<Props>> = ({
  onClick,
  children,
  className,
  disabled = false,
  icon: Icon = BiLinkExternal,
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
              "relative rounded-sm  px-8 py-2.5 flex gap-2.5 items-center justify-center bg-neutral-900 dark:bg-neutral-50 text-neutral-50 dark:text-neutral-900 top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1",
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
            "relative rounded-sm  px-8 py-2.5 flex gap-2.5 items-center justify-center bg-neutral-900 dark:bg-neutral-50 text-neutral-50 dark:text-neutral-900 top-0 left-0 transition-[top_left] hover:top-0.5 hover:left-0.5 active:top-1 active:left-1",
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

export default Button;

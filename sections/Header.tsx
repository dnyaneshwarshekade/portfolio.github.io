import Ingredients from "components/Header/Ingredients";
import GitHubProfile from "components/Header/GitHubProfile";
import Profiles from "components/Header/Profiles";
import NoSSR from "components/NoSSR";
import useWindowDimensions, { Breakpoints } from "hooks/useWindowDimensions";
import Image from "next/image";
import Lottie from "lottie-react";
import signatureAnimation from "../public/animations/signature.json";

const Signature = () => {
  return <Lottie animationData={signatureAnimation} loop={false} />;
};

const Header: React.FC = () => {
  const { width } = useWindowDimensions();
  const isDesktop = width > Breakpoints.md; // Desktop screen check

  return (
    <div
      id="header"
      className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 sm:px-8 text-center"
    >
      {/* Logo */}
      <Image src="/images/logo.png" width={400} height={100} alt="Dnyaneshwar Shekade" priority />

      {/* Hidden text for SEO */}
      <h1 className="sr-only">
        Dnyaneshwar Shekade - Portfolio
        <br />
        Designer, Developer, Photographer, Writer
        <br />
        Mumbai, India & Beed, Maharashtra
      </h1>

      {/* GitHub Profile & Ingredients (Side by Side on Desktop, Stacked on Mobile) */}
      <div className={`w-full flex flex-col ${isDesktop ? "md:flex-row justify-center gap-8" : "items-center"}`}>
        <NoSSR>
          <GitHubProfile size={isDesktop ? 384 : 300} />
        </NoSSR>
        <Ingredients />
      </div>

      {/* Social Profiles */}
      <Profiles />
    </div>
  );
};

export default Header;
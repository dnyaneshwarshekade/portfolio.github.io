import ModernHeader from "components/Header/ModernHeader";
import NoSSR from "components/NoSSR";

const Header: React.FC = () => {
  return (
    <NoSSR>
      <ModernHeader />
    </NoSSR>
  );
};

export default Header;
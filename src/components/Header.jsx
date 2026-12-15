import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header>
        <h1 className="text-white text-lg font-bold">
            <Link to="/">LOGO</Link>
        </h1>
    </header>
  );
};

export default Header;
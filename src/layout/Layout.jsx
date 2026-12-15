import Footer from "../components/Footer";
import Header from "../components/Header";

const Layout = ({ children }) => {
  return (
    <div className="max-w-[1300px] mx-auto px-5 py-10">
      <Header />
      {children}
      <Footer />
    </div>
  );
};

export default Layout;
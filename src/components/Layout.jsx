import Navbar from "./Navbar";
import Footer from "./Footer";

function Layout({ children, cartCount }) {
  return (
    <div>
      <Navbar cartCount={cartCount} />

      <main>{children}</main>

      <Footer />
    </div>
  );
}

export default Layout;
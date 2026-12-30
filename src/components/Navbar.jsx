function Navbar({ cartCount = 0 }) {
  return (
    <header className="site-header">
      <h2 className="logo">Aura Crochet 🧶</h2>

      <nav className="nav-links">
        <a href="#">Home</a>
        <a href="#products">Products</a>
        <a href="#cart">Cart ({cartCount})</a>
      </nav>
    </header>
  );
}

export default Navbar;
import Layout from "../components/Layout";
import ProductCard from "../components/ProductCard";

function Home({ cartCount, addToCart }) {
  const products = [
    {
      name: "Petal Coaster Set",
      price: 299,
      image: "/product1.png.jpeg"
    },
    {
      name: "Crochet Flower",
      price: 349,
      image: "/product2.png.jpeg"
    },
    {
      name: "Granny Square Tote",
      price: 899,
      image: "/product3.png.jpeg"
    },
    {
      name: "Bow Keychain",
      price: 199,
      image: "/product4.png.jpeg"
    },
    {
      name: "Ribbed Scrunchie",
      price: 249,
      image: "/product5.png.jpeg"
    },
    {
      name: "Cloud Beanie",
      price: 599,
      image: "/product6.png.jpeg"
    }
  ];

  return (
    <Layout cartCount={cartCount}>
      <div className="home-heading">
        <h1>Welcome to Aura Crochet 🌸</h1>
        <h2>Featured Products</h2>
      </div>

      <div id="products" className="product-grid">
        {products.map((product, index) => (
          <ProductCard
            key={index}
            image={product.image}
            name={product.name}
            price={product.price}
            addToCart={() => addToCart(product)}
          />
        ))}
      </div>
    </Layout>
  );
}

export default Home;
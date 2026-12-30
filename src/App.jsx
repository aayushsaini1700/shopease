
import './App.css'

function App() {
  return (
    <>
      <header className="navbar">
        <h2 className="logo">ShopEase<span>.</span></h2>

        <nav>
          <a href="/">Home</a>
          <a href="#products">Products</a>
          <a href="#categories">Categories</a>
        </nav>

        <div className="nav-actions">
          <button>Search</button>
          <button>Cart (0)</button>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-content">
            <p className="tagline">WELCOME TO SHOPEASE</p>
            <h1>Everything You Need, All in One Place.</h1>
            <p>
              Discover amazing products at great prices.
              Shopping made simple and easy.
            </p>
            <button className="shop-btn">Shop Now</button>
          </div>
        </section>

        
        <section id="categories" className="categories">
          <h2>Shop by Category</h2>
          <p>Explore our popular categories</p>

          <div className="category-grid">
    <div className="category-card">
      <div className="category-icon">📱</div>
      <h3>Electronics</h3>
    </div>

    <div className="category-card">
      <div className="category-icon">👕</div>
      <h3>Fashion</h3>
    </div>

    <div className="category-card">
      <div className="category-icon">🏠</div>
      <h3>Home & Living</h3>
    </div>

    <div className="category-card">
      <div className="category-icon">💄</div>
      <h3>Beauty</h3>
    </div>
  </div>
        </section>


        
<section id="products" className="products">
  <h2>Featured Products</h2>
  <p>Discover our latest collection</p>

  <div className="product-grid">
    <div className="product-card">
      <div className="product-image">🎧</div>
      <h3>Wireless Headphones</h3>
      <p className="price">₹1,499</p>
      <button>Add to Cart</button>
    </div>

    <div className="product-card">
      <div className="product-image">⌚</div>
      <h3>Smart Watch</h3>
      <p className="price">₹2,499</p>
      <button>Add to Cart</button>
    </div>

    <div className="product-card">
      <div className="product-image">👟</div>
      <h3>Running Shoes</h3>
      <p className="price">₹1,999</p>
      <button>Add to Cart</button>
    </div>

    <div className="product-card">
      <div className="product-image">🎒</div>
      <h3>Travel Backpack</h3>
      <p className="price">₹999</p>
      <button>Add to Cart</button>
    </div>
  </div>
</section>

      </main>
    </>
  )
}

export default App


import { useState, useEffect, useMemo } from 'react';
import './App.css';

function App() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  // 1. Fetch products when page loads
  useEffect(() => {

    const fetchProducts = async () => {
      try {
        const response = await fetch(
          'https://dummyjson.com/products'
        );

        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }

        const data = await response.json();

        setProducts(data.products);

      } catch (error) {
        console.log('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();

  }, []);

  // 2. Get unique categories
  const categories = useMemo(() => {
    return [
      'All',
      ...new Set(products.map((product) => product.category))
    ];
  }, [products]);

  // 3. Search and filter products
  const filteredProducts = useMemo(() => {

    console.log('Filtering products...');

    return products.filter((product) => {

      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === 'All' ||
        product.category === category;

      return matchesSearch && matchesCategory;

    });

  }, [products, search, category]);

  // 4. Loading message
  if (loading) {
    return <h2 className="loading">Loading products...</h2>;
  }

  return (
    <div className="app">

      <h1>Product Search & Filter</h1>

      {/* Search box */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Category dropdown */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {/* Product count */}
      <h3>
        Products Found: {filteredProducts.length}
      </h3>

      {/* Product display */}
      {filteredProducts.length > 0 ? (

        <div className="product-grid">

          {filteredProducts.map((product) => (

            <div className="product-card" key={product.id}>

              <img
                src={product.thumbnail}
                alt={product.title}
              />

              <h3>{product.title}</h3>

              <p>Category: {product.category}</p>

              <h3>₹{product.price}</h3>

            </div>

          ))}

        </div>

      ) : (

        <h2 className="empty">
          No products found
        </h2>

      )}

    </div>
  );
}

export default App;

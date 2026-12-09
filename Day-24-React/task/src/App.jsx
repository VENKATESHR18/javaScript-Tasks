
import { useState, useMemo } from 'react';
import './App.css';

const products = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 55000 },
  { id: 2, name: 'Mobile', category: 'Electronics', price: 25000 },
  { id: 3, name: 'Headphones', category: 'Electronics', price: 2000 },
  { id: 4, name: 'T-Shirt', category: 'Clothing', price: 800 },
  { id: 5, name: 'Jeans', category: 'Clothing', price: 1500 },
  { id: 6, name: 'Shoes', category: 'Footwear', price: 3000 },
  { id: 7, name: 'Watch', category: 'Accessories', price: 4500 },
  { id: 8, name: 'Backpack', category: 'Accessories', price: 1200 },
  { id: 9, name: 'Sneakers', category: 'Footwear', price: 2500 },
  { id: 10, name: 'Tablet', category: 'Electronics', price: 30000 }
];

function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('default');
  const [darkMode, setDarkMode] = useState(false);

  // Search + Filter + Sort
  const filteredProducts = useMemo(() => {
    console.log('Search / Filter / Sort calculation running');

    let result = products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );

    if (category !== 'All') {
      result = result.filter(
        (product) => product.category === category
      );
    }

    if (sort === 'low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === 'high') {
      result.sort((a, b) => b.price - a.price);
    }

    console.log('Filtered Products:', result);

    return result;
  }, [search, category, sort]);

  // Calculate total price
  const totalPrice = useMemo(() => {
    console.log('Total price calculation running');

    const total = filteredProducts.reduce(
      (sum, product) => sum + product.price,
      0
    );

    console.log('Total Price:', total);

    return total;
  }, [filteredProducts]);

  return (
    <div className={darkMode ? 'app dark' : 'app light'}>

      <header>
        <h1>Product Management</h1>

        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? 'Light Mode' : ' Dark Mode'}
        </button>
      </header>

      <div className="controls">

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Footwear">Footwear</option>
          <option value="Accessories">Accessories</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Default Sorting</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>

      </div>

      <h2>Products ({filteredProducts.length})</h2>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <div className="product-card" key={product.id}>
            <h3>{product.name}</h3>
            <p>Category: {product.category}</p>
            <h3>₹{product.price.toLocaleString('en-IN')}</h3>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="empty">No products found!</p>
      )}

      <div className="total">
        <h2>
          Total Price: ₹{totalPrice.toLocaleString('en-IN')}
        </h2>
      </div>

    </div>
  );
}

export default App;

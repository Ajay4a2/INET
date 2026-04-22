import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import ProductGrid from "../components/ProductGrid";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import { useDebounce } from "../hooks/useDebounce";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);

  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);

      try {
        const url = debouncedQuery
          ? `https://dummyjson.com/products/search?q=${debouncedQuery}`
          : `https://dummyjson.com/products`;

        const res = await fetch(url);
        const data = await res.json();

        setProducts(data.products || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [debouncedQuery]);

  return (
    <div className="container">
      <div className="header">
        <h1 className="title">Find something you'll love.</h1>
        <p className="subtitle">
          A curated catalogue of products. Search by title or category to narrow
          <br /> your discovery.
        </p>
      </div>

      <div className="search-wrapper">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          fill="currentColor"
          className="search-icon"
          viewBox="0 0 16 16"
        >
          <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
        </svg>

        <SearchBar query={query} setQuery={setQuery} />
      </div>

      <div className="content">
        {loading && <Loader />}

        {!loading && products.length === 0 && <EmptyState />}

        {!loading && products.length > 0 && <ProductGrid products={products} />}
      </div>
    </div>
  );
};

export default Home;

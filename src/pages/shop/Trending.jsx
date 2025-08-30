
import { useState, useEffect } from "react";
import { useFetchTrendingProductsQuery } from "../../redux/features/products/productsApi";
import ProductCards from "./ProductCards";

const Trending = () => {
  const [visibleProducts, setVisibleProducts] = useState(8);
  const { data: products = [], error, isLoading, refetch } = useFetchTrendingProductsQuery();

  // Debug: Log the products order
  useEffect(() => {
    if (products.length > 0) {
      console.log("Trending products received in frontend:", products.map(p => ({
        name: p.name,
        createdAt: p.createdAt,
        id: p._id
      })));
    }
  }, [products]);

  // Refetch trending products when component mounts to ensure latest data
  useEffect(() => {
    refetch();
  }, [refetch]);

  // Sort products by createdAt in descending order (newest first) as a backup
  const sortedProducts = [...products].sort((a, b) => {
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  const loadMoreProducts = () => {
    setVisibleProducts((prevCount) => prevCount + 4);
  };

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading trending products.</p>;

  return (
    <section className="section__container2 product__container">
      <h2 className="section__header">Trending Products</h2>
      <p className="section__subheader mb-12">
        Discover the hottest picks: our handpicked selection of trending products.
      </p>

      <div className="mt-1">
        <ProductCards products={sortedProducts.slice(0, visibleProducts)} />
      </div>

      <div className="product__btn mt-4">
        {visibleProducts < sortedProducts.length && (
          <button className="btn" onClick={loadMoreProducts}>
            Load More
          </button>
        )}
      </div>
    </section>
  );
};

export default Trending;

import { useEffect, useState } from "react";
import "./users.css";
import PageTitle from "../components/PageTitle";
function Products() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage , setProductsperPage] = useState(6);
  useEffect(() => {
    fetch("https://fooapi.com/api/products")
      .then((res) => {
        if (!res.ok) throw new Error("Failed To Load Products");
        return res.json();
      })
      .then((data) => setProducts(data.data))
      .catch((problem) => setError(problem.message))
      .finally(() => setIsLoading(false));
  }, []);

  // const productsPerPage = 6;

  const startIndex = (currentPage - 1) * productsPerPage;

  const visibleProuducts = products.slice(startIndex, startIndex + productsPerPage);

  const totalPages = Math.ceil(products.length / productsPerPage);
  return (
    <>
      <div id="user-heading">
        <PageTitle title="Products" description="Products Page" docTitle={`Products - Page${currentPage}`} />
      </div>
      {isLoading && <p>Products Is Loading ...</p>}
      {error && <p>Error: {error}</p>}
      {!isLoading && !error && products.length === 0 && (
        <p>No Prouducts To Show</p>
      )}
      <div className="users-grid">
        {visibleProuducts.map((product) => (
          <article className="user-card" key={product.id}>
            <div className="user-card-header">
              <h2 className="user-card-name">{product.brand}</h2>
            </div>
            <dl className="user-card-details">
              <div className="user-card-detail">
                <dt>Price</dt>
                <dd>{product.price}</dd>
              </div>
              <div className="user-card-detail">
                <dt>Rating</dt>
                <dd>{product.rating}</dd>
              </div>
              <div className="user-card-detail">
                <dt>Stock</dt>
                <dd>{product.stock}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
        <div>
          <label htmlFor="products-per-page">Products Per Page</label>
          <select id="products-per-page" value={productsPerPage} onChange={(event)=>{
            setProductsperPage(Number(event.target.value));
            setCurrentPage(1);
          }}>
            <option value="6">6 Per Page</option>
            <option value="12">12 Per Page</option>
            <option value="18">18 Per Page</option>
          </select>
        </div>

      {!isLoading && !error && products.length > 0 && (
        <div className="products-pagination">
          <button
            className="products-pagination-button"
            type="button"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
          >
            Previous
          </button>
          <span className="products-pagination-count" aria-live="polite">
            Page {currentPage} Of {totalPages}
          </span>
          <button
            className="products-pagination-button"
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
          >
            Next
          </button>
        </div>
      )}
    </>
  );
}
export default Products;

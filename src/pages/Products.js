import products from "../data/products";
import ProductCard from "../components/ProductCard"; 

function Products() {
  return (
    <div>
        <h1>All Housekeeping Products</h1>

        <div style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap"
        }}>
        {products.map((product) => (
            <ProductCard key={product.id} product={product} />
        ))}
        </div>

    </div>
  );
}

export default Products;
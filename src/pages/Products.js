import React, { useState, useEffect } from 'react';
import localProducts from "../data/products";
import ProductCard from "../components/ProductCard"; 
import { db, collection, getDocs } from '../firebase/firebaseConfig';

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Try reading from Firebase
        const querySnapshot = await getDocs(collection(db, "products"));
        
        if (querySnapshot.empty) {
            setProducts([]);
        } else {
            const fbProducts = [];
            querySnapshot.forEach((doc) => {
                fbProducts.push(doc.data());
            });
            setProducts(fbProducts);
        }
      } catch (err) {
        console.error("Firebase Error (falling back to local data):", err);
        setProducts(localProducts); // Fallback so app doesn't break
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1>All Housekeeping Products</h1>
        </div>

        {loading ? (
            <p>Loading products...</p>
        ) : (
            <div style={{
            display: "flex",
            gap: "20px",
            flexWrap: "wrap",
            }}>
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
            </div>
        )}

    </div>
  );
}

export default Products;
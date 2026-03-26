import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import localProducts from "../data/products";
import { db, doc, getDoc } from "../firebase/firebaseConfig";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        // Try getting single doc from Firestore
        const docRef = doc(db, "products", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            setProduct(docSnap.data());
            return; // Successful fetch, stop here!
        }
      } catch (err) {
        console.error("Firebase Details Error:", err);
      }
      
      // Fallback if not exists or if Firebase throws error (API keys empty)
      setError("Firebase error... loading from local static data.");
      const fallbackProd = localProducts.find((p) => p.id === Number(id));
      setProduct(fallbackProd);
      setLoading(false);
    };

    fetchProductDetails();
  }, [id]);

  if (loading && !product) return <div>Loading product...</div>;
  if (!product) return <div>Product not found!</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>{product.name}</h1>
      <p>Price: ₹{product.price}</p>
      {error && <small style={{ color: 'red' }}>⚠️ {error}</small>}
    </div>
  );
}

export default ProductDetails;
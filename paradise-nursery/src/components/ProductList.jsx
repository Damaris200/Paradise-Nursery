// src/components/ProductList.jsx
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../store/CartSlice";
import Navbar from "./Navbar";

const productsData = [
  // Indoor Plants
  { id: 1, name: "Fiddle Leaf Fig", category: "Indoor", price: 25, image: "/assets/fig.jpg" },
  { id: 2, name: "Snake Plant", category: "Indoor", price: 20, image: "/assets/snake.jpg" },
  { id: 3, name: "Peace Lily", category: "Indoor", price: 22, image: "/assets/lily.jpg" },
  { id: 4, name: "ZZ Plant", category: "Indoor", price: 28, image: "/assets/zz.jpg" },
  { id: 5, name: "Spider Plant", category: "Indoor", price: 18, image: "/assets/spider.jpg" },
  { id: 6, name: "Monstera", category: "Indoor", price: 30, image: "/assets/monstera.jpg" },
  // Succulents
  { id: 7, name: "Aloe Vera", category: "Succulent", price: 12, image: "/assets/aloe.jpg" },
  { id: 8, name: "Echeveria", category: "Succulent", price: 15, image: "/assets/echeveria.jpg" },
  { id: 9, name: "Jade Plant", category: "Succulent", price: 14, image: "/assets/jade.jpg" },
  { id: 10, name: "Haworthia", category: "Succulent", price: 13, image: "/assets/haworthia.jpg" },
  { id: 11, name: "Sedum", category: "Succulent", price: 11, image: "/assets/sedum.jpg" },
  { id: 12, name: "Lithops", category: "Succulent", price: 16, image: "/assets/lithops.jpg" },
  // Flowering Plants
  { id: 13, name: "Orchid", category: "Flowering", price: 35, image: "/assets/orchid.jpg" },
  { id: 14, name: "Begonia", category: "Flowering", price: 20, image: "/assets/begonia.jpg" },
  { id: 15, name: "Kalanchoe", category: "Flowering", price: 18, image: "/assets/kalanchoe.jpg" },
  { id: 16, name: "Anthurium", category: "Flowering", price: 30, image: "/assets/anthurium.jpg" },
  { id: 17, name: "Hibiscus", category: "Flowering", price: 25, image: "/assets/hibiscus.jpg" },
  { id: 18, name: "Marigold", category: "Flowering", price: 12, image: "/assets/marigold.jpg" }
];

const ProductList = () => {
  const dispatch = useDispatch();
  const [addedItems, setAddedItems] = useState([]);

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    setAddedItems([...addedItems, product.id]);
  };

  return (
    <div>
      <Navbar />
      <div style={styles.container}>
        {["Indoor", "Succulent", "Flowering"].map((category) => (
          <div key={category}>
            <h2>{category} Plants</h2>
            <div style={styles.grid}>
              {productsData.filter(p => p.category === category).map((product) => (
                <div key={product.id} style={styles.card}>
                  <img src={product.image} alt={product.name} style={styles.img} />
                  <h3>{product.name}</h3>
                  <p>${product.price}</p>
                  <button
                    onClick={() => handleAddToCart(product)}
                    disabled={addedItems.includes(product.id)}
                  >
                    {addedItems.includes(product.id) ? "Added" : "Add to Cart"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: { padding: "20px" },
  grid: { display: "flex", flexWrap: "wrap", gap: "20px" },
  card: { width: "200px", border: "1px solid #ccc", borderRadius: "8px", padding: "10px", textAlign: "center" },
  img: { width: "100%", height: "150px", objectFit: "cover", borderRadius: "5px" }
};

export default ProductList;
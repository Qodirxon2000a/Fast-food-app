import React, { useEffect, useState } from "react";
import "./Products.css";
import { Product } from "../../Components/Product/Product";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

export const Products = () => {
  const { search: query } = useLocation();
  const q = query?.split("=")[1]?.split("%20").join(" ") || "";
  const search = useSelector((state) => state.search);
  const [products, setProducts] = useState([]);

  // API dan mahsulotlarni olish
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:5000/service");
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("❌ Mahsulotlarni olishda xato:", error);
      }
    };

    fetchProducts();
  }, []);

  // Search filter
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  // Category filter
  const finalProducts = q
    ? filteredProducts.filter(
        (item) =>
          item.category_id?.name?.toLowerCase() === q.toLowerCase()
      )
    : filteredProducts;

  return (
    <div className="products">
      <Product data={finalProducts} />
    </div>
  );
};

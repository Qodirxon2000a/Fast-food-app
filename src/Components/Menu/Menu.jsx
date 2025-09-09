import React, { memo, useEffect, useState } from "react";
import "./Menu.css";
import { useNavigate } from "react-router-dom";

export const Menu = memo(() => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("http://localhost:5000/category");
        const data = await res.json();
        setCategories(data);
      } catch (error) {
        console.error("❌ Kategoriyalarni olishda xato:", error);
      }
    };

    fetchCategories();
  }, []);

  const handleClick = (catName) => {
    navigate(`?q=${catName}`);
  };

  return (
    <div className="menu">
      {categories.map((cat) => (
        <button
          key={cat._id}
          className="menu_item"
          onClick={() => handleClick(cat.name)}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
});

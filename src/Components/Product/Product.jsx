import React, { memo, Fragment } from "react";
import "./Product.css";
import { NumericFormat } from "react-number-format";
import { acAddItem } from "../../Context/items";
import { useDispatch } from "react-redux";

export const Product = memo(({ data }) => {
  const dispatch = useDispatch();

  const handeAddToCart = (item) => {
    dispatch(acAddItem(item));
  };

  return (
    <Fragment>
      {data?.map((item) => (
        <figure key={item.id} className="product" title={item.name}>
          <img
            src={item.image ? `http://localhost:5000${item.image}` : "/fallback-image.jpg"}
            alt={item.name}
          />
          <h1>{item.name}</h1>
          <NumericFormat
            value={item.price}
            allowLeadingZeros
            thousandSeparator=" "
            displayType="text"
            suffix=" so'm"
            className="price"
          />
          <button className="add-btn" onClick={() => handeAddToCart(item)}>
            ➕ Qo‘shish
          </button>
        </figure>
      ))}
    </Fragment>
  );
});

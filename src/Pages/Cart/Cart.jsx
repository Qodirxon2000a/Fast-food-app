import React, { useEffect } from "react";
import "./Cart.css";
import { useSelector, useDispatch } from "react-redux";
import { BsFillTrashFill } from "react-icons/bs";
import { acIncItem, acDecItem, acDeleteItem, acClearCart } from "../../Context/items";
import { NumericFormat } from "react-number-format";
import empty from "./7077465.png";
import { enqueueSnackbar } from "notistack";

export const Cart = () => {
  const items = useSelector((state) => state.items);
  const dispatch = useDispatch();

  // Log items for debugging
  useEffect(() => {
    console.log("Cart items:", items);
  }, [items]);

  const handleIncItem = (id) => {
    console.log("Incrementing item:", id);
    dispatch(acIncItem(id));
  };

  const handleDecItem = (id) => {
    console.log("Decrementing item:", id);
    dispatch(acDecItem(id));
  };

  const handleDeleteItem = (id) => {
    console.log("Deleting item:", id);
    dispatch(acDeleteItem(id));
  };

  const totalPrice = items.reduce((acc, item) => {
    return acc + item.price * item.quantity;
  }, 0);

  const handleBuy = async () => {
    try {
      // Group items by category_id._id
      const itemsByCategory = items.reduce((acc, item) => {
        const categoryId = item.category_id._id;
        if (!acc[categoryId]) {
          acc[categoryId] = [];
        }
        acc[categoryId].push(item);
        return acc;
      }, {});

      // Create separate orders for each category
      const orderPromises = Object.values(itemsByCategory).map(async (categoryItems) => {
        const payload = {
          services: categoryItems.map((item) => ({
            _id: item._id,
            name: item.name,
            price: item.price,
            category_id: item.category_id._id,
            quantity: item.quantity,
          })),
          total_price: categoryItems.reduce((acc, item) => acc + item.price * item.quantity, 0),
          date: new Date().toISOString(),
        };

        const response = await fetch("http://localhost:5000/order", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || "Buyurtma yuborishda xato");
        }

        return response;
      });

      // Execute all order requests
      await Promise.all(orderPromises);

      enqueueSnackbar("Sizning buyurtmangiz qabul qilindi", { variant: "success" });
      dispatch(acClearCart());
    } catch (error) {
      enqueueSnackbar(error.message || "Buyurtma yuborishda xato", { variant: "error" });
      console.error("❌ Buyurtma yuborishda xato:", error);
    }
  };

  return (
    <div className="cart">
      <ol className="cart_items">
        <li>
          <h1>Maxsulot Nomi</h1>
          <h2>Miqdori</h2>
          <h3>Narxi</h3>
        </li>

        {items?.map((item) => (
          <li className="cart__item" key={item._id}>
            <p>{item.name}</p>

            <div>
              <button onClick={() => handleDecItem(item._id)}>-</button>
              <p>{item.quantity}</p>
              <button onClick={() => handleIncItem(item._id)}>+</button>
            </div>

            <span>{item.price * item.quantity}</span>
            <button onClick={() => handleDeleteItem(item._id)}>
              <BsFillTrashFill />
            </button>
          </li>
        ))}
      </ol>

      <figure style={items?.length ? { display: "none" } : {}}>
        <img src={empty} alt="Empty cart" />
      </figure>

      <div className="cart_action">
        <h1>
          <span>Umumiy Narx:</span>
          <NumericFormat
            value={totalPrice}
            allowLeadingZeros
            thousandSeparator=" "
            displayType="text"
            suffix=" so'm"
          />
        </h1>

        <button disabled={!items?.length} onClick={handleBuy}>
          Sotish
        </button>
      </div>
    </div>
  );
};
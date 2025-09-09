const data = JSON.parse(localStorage.getItem("items") || "[]");

export const reItems = (state = data, action) => {
  switch (action.type) {
    case "ADD_ITEM":
      const newItem = { ...action.payload, quantity: 1 }; // quantity ni default 1
      const id = newItem._id; // ✅ _id ishlatyapmiz

      const find = state.find((item) => item._id === id);

      const items = [...state, newItem];

      const newData = state.map((item) =>
        item._id === id ? { ...item, quantity: item.quantity + 1 } : item
      );

      localStorage.setItem("items", JSON.stringify(find ? newData : items));
      return find ? newData : items;

    case "INC_ITEM":
      const inc = state.map((item) =>
        item._id === action.payload ? { ...item, quantity: item.quantity + 1 } : item
      );
      localStorage.setItem("items", JSON.stringify(inc));
      return inc;

    case "DEC_ITEM":
      const dec = state
        .map((item) => {
          if (item._id === action.payload) {
            return { ...item, quantity: item.quantity - 1 };
          }
          return item;
        })
        .filter((item) => item.quantity > 0); // ✅ quantity 0 bo‘lsa, o‘chadi

      localStorage.setItem("items", JSON.stringify(dec));
      return dec;

    case "DELETE_ITEM":
      const filter = state.filter((item) => item._id !== action.payload);
      localStorage.setItem("items", JSON.stringify(filter));
      return filter;

    case "CLEAR_CART":
      localStorage.removeItem("items");
      return [];

    default:
      return state;
  }
};

export const acAddItem = (item) => ({ type: "ADD_ITEM", payload: item });
export const acIncItem = (id) => ({ type: "INC_ITEM", payload: id });
export const acDecItem = (id) => ({ type: "DEC_ITEM", payload: id });
export const acDeleteItem = (id) => ({ type: "DELETE_ITEM", payload: id });
export const acClearCart = () => ({ type: "CLEAR_CART" });

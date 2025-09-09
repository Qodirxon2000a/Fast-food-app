import React, { useState } from "react";
import { Header } from "./Components/Header/Header";
import { Products } from "./Pages/Products/Products";
import { Menu } from "./Components/Menu/Menu";
import { Cart } from "./Pages/Cart/Cart";
import { Sidebar } from "./Components/Sidebar/Sidebar";
import { Login } from "./Pages/Login/Login"; // login sahifani import

export const Router = () => {
  const [isAuth, setIsAuth] = useState(false); // login bo‘lganini saqlash

  // agar login qilmagan bo‘lsa faqat Login sahifasi chiqadi
  if (!isAuth) {
    return <Login onLogin={() => setIsAuth(true)} />;
  }

  // login qilgandan keyin layout chiqadi
  return (
    <main className="main">
      <header className="header">
        <Header />
      </header>
      <aside className="aside">
        <Cart />
        <Sidebar />
      </aside>
      <section className="section">
        <Products />
        <Menu />
      </section>
    </main>
  );
};

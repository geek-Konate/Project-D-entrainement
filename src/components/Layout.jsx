import React from "react";
import NavBAr from "./NavBAr";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div>
      <main className="flex min-h-svh flex-col">
        <NavBAr />
        <section className="flex-grow">
          <Outlet />
        </section>

        <Footer />
      </main>
    </div>
  );
}

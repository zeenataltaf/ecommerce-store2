import Navbar from "@/components/Navbar";
import AnimatedBackground from "@/components/AnimatedBackground";

import Home from "@/sections/Home";
import Products from "@/sections/Products";
import Cart from "@/sections/Cart";
import Contact from "@/sections/Contacts";

export default function Page() {
  return (
    <>
      <AnimatedBackground />
      <Navbar />

      <main className="pt-20">
        <Home />
        <Products />
        <Cart />
        <Contact />
      </main>
    </>
  );
}

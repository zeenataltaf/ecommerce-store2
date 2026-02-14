"use client";

export default function Navbar() {
  const links = [
    { name: "Home", id: "home" },
    { name: "Products", id: "products" },
    { name: "Cart", id: "cart" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/70 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="font-bold text-lg">MyShop</h1>

        <div className="flex gap-6">
          {links.map(link => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="text-sm font-medium hover:text-blue-600 transition"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

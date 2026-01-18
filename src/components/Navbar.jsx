"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { LogOut, Menu, X, ShoppingBag, User } from "lucide-react"; // Icons install koro: npm install lucide-react

export default function Navbar() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();


  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Items", href: "/items" },
    ...(isAuthenticated ? [{ name: "Add Item", href: "/add-item" }] : []),
  ];

  useEffect(() => {
    const hasAuthCookie = document.cookie
      .split("; ")
      .some((row) => row.startsWith("auth="));
    setIsAuthenticated(hasAuthCookie);
    setIsMobileMenuOpen(false); 
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await fetch("/api/logout", { method: "POST" });
      toast.success("Logged out successfully");
      router.push("/");
      router.refresh();
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  return (
    <nav className="bg-zinc-950 text-white sticky top-0 z-50 border-b border-zinc-800 backdrop-blur-md bg-opacity-90">
      <div className=" mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
 
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-blue-600 p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
              <ShoppingBag size={20} />
            </div>
            <span className="font-bold text-xl tracking-tight uppercase">Shop<span className="text-blue-500">BD</span></span>
          </Link>


          <div className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-blue-400 ${
                  pathname === link.href ? "text-blue-500" : "text-zinc-400"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="h-6 w-[1px] bg-zinc-800 mx-2" />

            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-300"
              >
                <LogOut size={16} />
                Logout
              </button>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-medium transition-all"
              >
                <User size={16} />
                Login
              </Link>
            )}
          </div>

 
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-zinc-400 hover:text-white p-2"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

   
      {isMobileMenuOpen && (
        <div className="md:hidden bg-zinc-900 border-b border-zinc-800 px-4 py-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-lg font-medium ${
                pathname === link.href ? "text-blue-500" : "text-zinc-400"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-zinc-800">
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="w-full flex justify-center items-center gap-2 bg-red-600 text-white py-3 rounded-xl"
              >
                <LogOut size={18} /> Logout
              </button>
            ) : (
              <Link
                href="/login"
                className="w-full flex justify-center items-center gap-2 bg-blue-600 text-white py-3 rounded-xl font-semibold"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
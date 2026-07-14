"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import {
  Menu,
  X,
  Terminal,
  User,
  LogOut,
  PlusCircle,
  LayoutDashboard,
  Compass,
  Info,
  Mail,
  Loader2,
  ShieldAlert,
} from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();
  const isLoggedIn = !!session;
  const userName = session?.user?.name || "User";

  const isAdmin =
    session?.user &&
    ((session.user as any).role === "admin" || session.user.email === "admin@gmail.com");

  const loggedOutRoutes = [
    { name: "Explore", path: "/explore", icon: <Compass size={16} /> },
    { name: "About", path: "/about", icon: <Info size={16} /> },
    { name: "Contact", path: "/contact", icon: <Mail size={16} /> },
  ];

  const loggedInRoutes = [
    { name: "Explore", path: "/explore", icon: <Compass size={16} /> },
    { name: "Add Gear", path: "/items/add", icon: <PlusCircle size={16} /> },
    {
      name: "Manage",
      path: "/items/manage",
      icon: <LayoutDashboard size={16} />,
    },
    { name: "About", path: "/about", icon: <Info size={16} /> },
    { name: "Contact", path: "/contact", icon: <Mail size={16} /> },
  ];

  let activeRoutes = isLoggedIn ? [...loggedInRoutes] : [...loggedOutRoutes];

  if (isLoggedIn && isAdmin) {
    activeRoutes = [
      { name: "Admin", path: "/admin", icon: <ShieldAlert size={16} /> },
      ...activeRoutes,
    ];
  }

  // Logout Function via Better-Auth
  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          setIsOpen(false);
          router.push("/login");
          router.refresh();
        },
      },
    });
  };

  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-zinc-800/60 bg-[#101013] backdrop-blur-xl shadow-sm shadow-black/20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link
              href="/"
              className="flex items-center gap-2 text-white font-bold tracking-tight text-lg"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-violet-500">
                <Terminal size={16} />
              </div>
              <span className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                VoltGear
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:block">
            <div className="flex items-center gap-6">
              {activeRoutes.map((route) => {
                const isActive = pathname === route.path;
                return (
                  <Link
                    key={route.path}
                    href={route.path}
                    className={`text-sm font-medium transition-colors hover:text-white ${
                      isActive ? "text-violet-400" : "text-zinc-400"
                    }`}
                  >
                    {route.name}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Desktop Authentication Buttons */}
          <div className="hidden md:block">
            <div className="flex items-center gap-4">
              {isPending ? (
                <Loader2 size={16} className="animate-spin text-zinc-500" />
              ) : isLoggedIn ? (
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/50 px-3 py-1.5 text-xs font-medium text-zinc-300">
                    <User size={12} className="text-violet-400" />
                    <span>{userName}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900/30 px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
                  >
                    <LogOut size={12} />
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <Link
                    href="/login"
                    className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className="rounded-md bg-white px-3.5 py-1.5 text-sm font-medium text-black transition-all hover:bg-zinc-200"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-zinc-400 hover:bg-zinc-900 hover:text-white focus:outline-none"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="border-b border-zinc-800 bg-[#09090b] md:hidden px-4 pt-2 pb-4 space-y-1">
          {activeRoutes.map((route) => {
            const isActive = pathname === route.path;
            return (
              <Link
                key={route.path}
                href={route.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-base font-medium transition-colors ${
                  isActive
                    ? "bg-zinc-900 text-violet-400"
                    : "text-zinc-400 hover:bg-zinc-900/50 hover:text-white"
                }`}
              >
                {route.icon}
                {route.name}
              </Link>
            );
          })}

          <div className="border-t border-zinc-800/60 mt-4 pt-4 px-3">
            {isPending ? (
              <div className="flex justify-center py-2">
                <Loader2 size={16} className="animate-spin text-zinc-500" />
              </div>
            ) : isLoggedIn ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-medium text-zinc-300">
                  <User size={14} className="text-violet-400" />
                  <span>Logged in as: {userName}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 rounded-md border border-zinc-800 bg-zinc-900/50 py-2 text-sm font-medium text-zinc-400 hover:text-white"
                >
                  <LogOut size={14} />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center rounded-md border border-zinc-800 bg-zinc-900/50 py-2 text-sm font-medium text-zinc-300"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center rounded-md bg-white py-2 text-sm font-medium text-black"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
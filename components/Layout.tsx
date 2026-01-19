"use client";

import {
  Image as ImageIcon,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { PHONE_NUMBER, STORE_NAME } from "../constants";

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "トップ", path: "/" },
    { name: "コンセプト", path: "/concept" },
    { name: "セラピスト", path: "/therapists" },
    { name: "写メ日記", path: "/diary" },
    { name: "出勤表", path: "/schedule" },
    { name: "料金・システム", path: "/system" },
    { name: "アクセス", path: "/access" },
    { name: "求人情報", path: "/recruit" },
  ];

  return (
    <div className="min-h-screen flex flex-col selection:bg-gold-500 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-luxury-black/90 backdrop-blur-md border-b border-gold-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <Link href="/" className="flex flex-col">
              <span className="font-serif text-xl tracking-[0.2em] gold-gradient font-bold">
                {STORE_NAME}
              </span>
              <span className="text-[10px] tracking-[0.4em] text-gray-400 uppercase">
                Tokyo Roppongi
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-6 items-center">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`text-sm font-bold tracking-widest hover:text-gold-400 transition-colors ${
                    pathname === link.path ? "text-gold-500" : "text-gray-300"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="bg-gold-600 hover:bg-gold-500 text-white px-5 py-2 rounded-full flex items-center gap-2 transition-all font-bold text-sm"
              >
                <Phone size={14} />
                電話予約
              </a>
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden text-gold-500"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Overlay */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-luxury-black/95 backdrop-blur-xl border-b border-gold-900/30 animate-in slide-in-from-top duration-300">
            <div className="px-4 pt-4 pb-8 space-y-4 text-center">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className="block text-lg tracking-widest text-gray-300 py-3 border-b border-gold-900/10"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 flex flex-col gap-4">
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="bg-gold-600 text-white py-4 rounded-xl flex justify-center items-center gap-2 font-bold"
                >
                  <Phone size={20} /> 電話で予約
                </a>
                <a
                  href="#"
                  className="bg-green-600 text-white py-4 rounded-xl flex justify-center items-center gap-2 font-bold"
                >
                  <MessageCircle size={20} /> LINEで予約
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">{children}</main>

      {/* Footer */}
      <footer className="bg-luxury-black border-t border-gold-900/30 pt-16 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="font-serif text-2xl gold-gradient font-bold mb-4">
              {STORE_NAME}
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-md">
              東京・六本木に佇む、大人のための最高級隠れ家サロン。洗練された空間と、選び抜かれたセラピストによる極上の癒やしを提供いたします。
            </p>
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2 text-gold-400">
                <Phone size={16} /> {PHONE_NUMBER}
              </p>
              <p className="text-gray-400">
                営業時間: 11:00 - 翌朝05:00 (年中無休)
              </p>
              <p className="text-gray-400">
                住所: 東京都港区六本木X-X-X LUXEビル 4F
              </p>
            </div>
          </div>
          <div>
            <h3 className="text-gold-500 font-bold text-sm mb-6 tracking-widest uppercase">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link href="/concept" className="hover:text-gold-400">
                  当店のコンセプト
                </Link>
              </li>
              <li>
                <Link href="/therapists" className="hover:text-gold-400">
                  セラピスト一覧
                </Link>
              </li>
              <li>
                <Link href="/diary" className="hover:text-gold-400">
                  写メ日記一覧
                </Link>
              </li>
              <li>
                <Link href="/system" className="hover:text-gold-400">
                  料金・システム
                </Link>
              </li>
              <li>
                <Link href="/access" className="hover:text-gold-400">
                  アクセス
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-gold-500 font-bold text-sm mb-6 tracking-widest uppercase">
              Information
            </h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link href="/recruit" className="hover:text-gold-400">
                  セラピスト求人
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-gold-400">
                  利用規約
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold-400">
                  プライバシーポリシー
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="text-center mt-16 text-[10px] text-gray-600 tracking-[0.2em]">
          &copy; {new Date().getFullYear()} {STORE_NAME}. ALL RIGHTS RESERVED.
        </div>
      </footer>

      {/* Floating Sticky CTA (Mobile Only) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-4 bg-gradient-to-t from-luxury-black to-transparent pointer-events-none">
        <div className="flex gap-2 pointer-events-auto">
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="flex-1 bg-gold-600 text-white font-bold py-4 rounded-xl flex justify-center items-center gap-2 shadow-2xl"
          >
            <Phone size={20} /> 電話予約
          </a>
          <a
            href="#"
            className="flex-1 bg-green-600 text-white font-bold py-4 rounded-xl flex justify-center items-center gap-2 shadow-2xl"
          >
            <MessageCircle size={20} /> LINE予約
          </a>
          <Link
            href="/diary"
            className="w-16 bg-luxury-dark text-gold-500 py-4 rounded-xl flex justify-center items-center border border-gold-900/50 shadow-2xl"
          >
            <ImageIcon size={20} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Layout;

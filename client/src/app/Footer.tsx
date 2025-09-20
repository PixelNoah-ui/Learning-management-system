"use client";

import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-muted z-50 text-muted-foreground border-t py-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <h2 className="text-2xl font-semibold text-foreground mb-2">
            LMS Academy
          </h2>
          <p className="text-sm leading-relaxed">
            Empowering learners worldwide with top-quality, accessible
            education. Learn at your pace, from anywhere.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-foreground mb-2">Quick Links</h3>
          <ul className="space-y-1 text-sm">
            <li>
              <Link href="/courses" className="hover:underline">
                Courses
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:underline">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:underline">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:underline">
                FAQs
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-foreground mb-2">Follow Us</h3>
          <div className="flex gap-4 text-foreground/80">
            <Link href="#" className="hover:text-primary transition">
              <Facebook className="w-5 h-5" />
            </Link>
            <Link href="#" className="hover:text-primary transition">
              <Twitter className="w-5 h-5" />
            </Link>
            <Link href="#" className="hover:text-primary transition">
              <Instagram className="w-5 h-5" />
            </Link>
            <Link href="#" className="hover:text-primary transition">
              <Linkedin className="w-5 h-5" />
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-foreground mb-2">Stay Updated</h3>
          <p className="text-sm mb-3">
            Get the latest courses and updates delivered to your inbox.
          </p>
          <form className="flex items-center">
            <input
              type="email"
              placeholder="Your email"
              className="px-3 py-2 w-full text-sm bg-background border border-border rounded-l-md outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              type="submit"
              className="bg-primary text-primary-foreground px-4 py-2 text-sm rounded-r-md hover:opacity-90 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center text-xs mt-10 text-muted-foreground/70">
        © {new Date().getFullYear()} LMS Academy. All rights reserved.
      </div>
    </footer>
  );
}

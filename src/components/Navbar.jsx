import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { ShoppingBag, Instagram, Youtube, MessageCircle, Menu, X } from "lucide-react";

const linkCls = ({ isActive }) =>
  "text-sm font-medium transition " +
  (isActive ? "text-white" : "text-white/70 hover:text-white");

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <div className="h-9 w-9 rounded-xl bg-white text-black grid place-items-center font-black">
            T
          </div>
          <div className="leading-tight">
            <p className="text-white font-semibold">TeeStore</p>
            <p className="text-xs text-white/50 -mt-0.5">Streetwear</p>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" className={linkCls}>Home</NavLink>
          <NavLink to="/products" className={linkCls}>Products</NavLink>
          <NavLink to="/admin/login" className={linkCls}>Admin</NavLink>
        </nav>

        <div className="flex items-center gap-2">
          {/* Social icons - hide on very small screens */}
          <div className="hidden sm:flex items-center gap-2">
            <a className="p-2 rounded-xl hover:bg-white/10" href="https://wa.me/919999999999" target="_blank" rel="noreferrer" title="WhatsApp">
              <MessageCircle className="h-5 w-5 text-white/70" />
            </a>
            <a className="p-2 rounded-xl hover:bg-white/10" href="https://instagram.com/" target="_blank" rel="noreferrer" title="Instagram">
              <Instagram className="h-5 w-5 text-white/70" />
            </a>
            <a className="p-2 rounded-xl hover:bg-white/10" href="https://youtube.com/" target="_blank" rel="noreferrer" title="YouTube">
              <Youtube className="h-5 w-5 text-white/70" />
            </a>
          </div>

          <Link
            to="/cart"
            className="ml-1 inline-flex items-center gap-2 rounded-xl bg-white text-black px-3 py-2 text-sm font-semibold hover:opacity-90"
            onClick={() => setOpen(false)}
          >
            <ShoppingBag className="h-4 w-4" /> Cart
          </Link>
        

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5 text-white" /> : <Menu className="h-5 w-5 text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-black/80">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-3 flex flex-col gap-2">
            <Link className="text-white/80 hover:text-white py-2" to="/" onClick={() => setOpen(false)}>Home</Link>
            <Link className="text-white/80 hover:text-white py-2" to="/products" onClick={() => setOpen(false)}>Products</Link>
            <Link className="text-white/80 hover:text-white py-2" to="/admin/login" onClick={() => setOpen(false)}>Admin</Link>

            <div className="flex gap-2 pt-2">
              <a className="p-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10" href="https://wa.me/919999999999" target="_blank" rel="noreferrer">
                <MessageCircle className="h-5 w-5 text-white/70" />
              </a>
              <a className="p-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10" href="https://instagram.com/" target="_blank" rel="noreferrer">
                <Instagram className="h-5 w-5 text-white/70" />
              </a>
              <a className="p-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10" href="https://youtube.com/" target="_blank" rel="noreferrer">
                <Youtube className="h-5 w-5 text-white/70" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
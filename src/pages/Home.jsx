import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Page from "../components/Page";
import { fetchProducts } from "../redux/actions/productActions";

export default function Home() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((s) => s.products);

  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts());
  }, [status, dispatch]);

  return (
    <Page>
      <div className="mx-auto max-w-6xl px-4 py-10 text-white">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/10 to-transparent p-10">
          <h1 className="text-4xl md:text-6xl font-extrabold">TeeStore</h1>
          <p className="mt-3 text-white/60 max-w-xl">
            Admin add panna products Redux + localStorage-la save aagum. Home/Products auto show aagum.
          </p>

          <div className="mt-6 flex gap-3">
            <Link to="/products" className="rounded-xl bg-white text-black px-5 py-3 font-semibold hover:opacity-90">
              Shop Now
            </Link>
            <Link to="/admin/products" className="rounded-xl border border-white/20 text-white px-5 py-3 font-semibold hover:bg-white/10">
              Admin Products
            </Link>
          </div>
        </div>

        <h2 className="mt-10 text-xl font-bold">Featured</h2>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.slice(0, 4).map((p) => (
            <div key={p.id} className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden">
              <img src={p.image} alt={p.title} className="h-52 w-full object-cover" />
              <div className="p-4">
                <p className="text-xs text-white/60">{p.tag} • {p.category}</p>
                <p className="mt-1 font-semibold">{p.title}</p>
                <p className="mt-2 text-sm">
                  <span className="font-bold">₹{p.price}</span>{" "}
                  <span className="text-white/50 line-through">₹{p.mrp}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Page>
  );
}
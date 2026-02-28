import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import Page from "../components/Page";
import { fetchProducts } from "../redux/actions/productActions";
import { setCategory, setQuery } from "../redux/slices/productSlice";

const CATEGORIES = ["ALL", "MEN", "WOMEN", "KIDS"];

export default function Products() {
  const dispatch = useDispatch();
  const { items, status, category, query } = useSelector((s) => s.products);

  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts());
  }, [status, dispatch]);

  const filtered = useMemo(() => {
    const byCat = category === "ALL" ? items : items.filter((p) => p.category === category);
    const q = query.trim().toLowerCase();
    if (!q) return byCat;
    return byCat.filter((p) => p.title.toLowerCase().includes(q));
  }, [items, category, query]);

  return (
    <Page>
      <div className="mx-auto max-w-6xl px-4 py-10 text-white">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold">All Products</h2>
            <p className="text-white/60 text-sm mt-1">Redux + localStorage data</p>
          </div>

          <input
            value={query}
            onChange={(e) => dispatch(setQuery(e.target.value))}
            placeholder="Search tees…"
            className="w-full md:w-80 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/30"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => dispatch(setCategory(c))}
              className={
                "rounded-full px-4 py-2 text-sm font-semibold border transition " +
                (category === c
                  ? "bg-white text-black border-white"
                  : "bg-white/5 text-white/80 border-white/10 hover:bg-white/10")
              }
            >
              {c === "ALL" ? "All" : c}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <div key={p.id} className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden">
              <img src={p.image} alt={p.title} className="h-60 w-full object-cover" />
              <div className="p-4">
                <p className="text-xs text-white/60">
                  {p.tag} • {p.color} • {p.category}
                </p>
                <p className="mt-1 font-semibold">{p.title}</p>
                <p className="mt-2 text-sm">
                  <span className="font-bold text-white">₹{p.price}</span>{" "}
                  <span className="text-white/50 line-through">₹{p.mrp}</span>
                </p>
                <button className="mt-4 w-full rounded-xl bg-white text-black py-2 text-sm font-semibold hover:opacity-90">
                  Add to cart
                </button>
              </div>
            </div>
          ))}

          {filtered.length === 0 && <div className="text-white/60">No products.</div>}
        </div>
      </div>
    </Page>
  );
}
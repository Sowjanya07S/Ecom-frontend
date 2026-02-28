import { useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Page from "../components/Page";
import { fetchProducts } from "../redux/actions/productActions";

export default function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { items, status } = useSelector((s) => s.products);

  useEffect(() => {
    // If user opens details directly / refresh, load products first
    if (status === "idle" || items.length === 0) {
      dispatch(fetchProducts());
    }
  }, [status, items.length, dispatch]);

  const product = useMemo(() => items.find((p) => p.id === id), [items, id]);

  // still loading
  if (status === "loading" && !product) {
    return (
      <Page>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 text-white">
          <p className="text-white/70">Loading...</p>
        </div>
      </Page>
    );
  }

  if (!product) {
    return (
      <Page>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 text-white">
          <p className="text-white/70">Product not found.</p>
          <Link className="text-white underline" to="/products">
            Go back
          </Link>
        </div>
      </Page>
    );
  }

  return (
    <Page>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 text-white">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/10 bg-white/5 overflow-hidden">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-[420px] object-cover"
            />
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs text-white/60">
              {product.tag} • {product.category} • {product.color}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold">{product.title}</h1>

            <p className="mt-3 text-lg">
              <span className="font-bold">₹{product.price}</span>{" "}
              <span className="text-white/50 line-through">₹{product.mrp}</span>
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button className="rounded-xl bg-white text-black px-5 py-3 font-semibold hover:opacity-90">
                Add to cart
              </button>
              <Link
                to="/products"
                className="rounded-xl border border-white/20 px-5 py-3 font-semibold hover:bg-white/10"
              >
                Back
              </Link>
            </div>

            <div className="mt-6 text-sm text-white/60">
              Next: size selector + qty + cart redux connect.
            </div>
          </div>
        </div>
      </div>
    </Page>
  );
}
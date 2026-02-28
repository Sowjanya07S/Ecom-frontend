import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Page from "../components/Page";
import {
  addProduct,
  deleteProduct,
  fetchProducts,
  resetProducts,
} from "../redux/actions/productActions";

const CATEGORIES = ["MEN", "WOMEN", "KIDS"];

function toNumber(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

export default function AdminProducts() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((s) => s.products);

  useEffect(() => {
    if (status === "idle") dispatch(fetchProducts());
  }, [status, dispatch]);

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [mrp, setMrp] = useState("");
  const [tag, setTag] = useState("");
  const [color, setColor] = useState("");
  const [category, setCategory] = useState("MEN");
  const [imageDataUrl, setImageDataUrl] = useState("");

  const canSave = useMemo(() => {
    return (
      title.trim() &&
      toNumber(price) > 0 &&
      toNumber(mrp) > 0 &&
      tag.trim() &&
      color.trim() &&
      category
    );
  }, [title, price, mrp, tag, color, category]);

  function onPickImage(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setImageDataUrl(String(reader.result || ""));
    reader.readAsDataURL(file);
  }

  function onSave() {
    if (!canSave) return;

    const newProduct = {
      id: `tee-${Date.now()}`,
      title: title.trim(),
      price: toNumber(price),
      mrp: toNumber(mrp),
      tag: tag.trim(),
      color: color.trim(),
      category,
      image:
        imageDataUrl ||
        "https://images.unsplash.com/photo-1520975958225-5c4f7f0b1b63?auto=format&fit=crop&w=1200&q=80",
    };

    dispatch(addProduct(newProduct));

    setTitle("");
    setPrice("");
    setMrp("");
    setTag("");
    setColor("");
    setCategory("MEN");
    setImageDataUrl("");
  }

  return (
    <Page>
      <div className="mx-auto max-w-6xl px-4 py-10 text-white">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold">Admin - Products</h2>
            <p className="text-white/60 mt-2">
              Save - Redux + localStorage. Home/Products auto show.
            </p>
          </div>

          <button
            type="button"
            onClick={() => dispatch(resetProducts())}
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold hover:bg-white/10"
          >
            Reset to Defaults
          </button>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Form */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-bold text-lg">Add Product</h3>

            <div className="mt-4 grid gap-3">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Title"
                className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none"
              />

              <div className="grid grid-cols-2 gap-3">
                <input
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="Price (Rs)"
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none"
                />
                <input
                  value={mrp}
                  onChange={(e) => setMrp(e.target.value)}
                  placeholder="MRP (Rs)"
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <input
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                  placeholder="Tag (Best Seller / New Drop)"
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none"
                />
                <input
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  placeholder="Color"
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>

                <input
                  type="file"
                  accept="image/*"
                  onChange={onPickImage}
                  className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none"
                />
              </div>

              {imageDataUrl ? (
                <div className="mt-2 overflow-hidden rounded-2xl border border-white/10">
                  <img
                    src={imageDataUrl}
                    alt="preview"
                    className="h-52 w-full object-cover"
                  />
                </div>
              ) : null}

              <button
                type="button"
                disabled={!canSave}
                onClick={onSave}
                className={
                  "mt-2 w-full rounded-xl py-3 text-sm font-semibold transition " +
                  (canSave
                    ? "bg-white text-black hover:opacity-90"
                    : "bg-white/20 text-white/50 cursor-not-allowed")
                }
              >
                Save Product
              </button>
            </div>
          </div>

          {/* List */}
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
            <h3 className="font-bold text-lg">Current Products ({items.length})</h3>

            <div className="mt-4 space-y-3 max-h-[520px] overflow-auto pr-2">
              {items.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 p-3"
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-14 w-14 rounded-xl object-cover border border-white/10"
                  />
                  <div className="flex-1">
                    <p className="font-semibold">{p.title}</p>
                    <p className="text-xs text-white/60">
                      {p.category} | Rs {p.price}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => dispatch(deleteProduct(p.id))}
                    className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold hover:bg-white/10"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>

            <p className="mt-3 text-xs text-white/50">
              Note: base64 image localStorage size limit irukku. Later backend-la Cloudinary use pannuvom.
            </p>
          </div>
        </div>
      </div>
    </Page>
  );
}
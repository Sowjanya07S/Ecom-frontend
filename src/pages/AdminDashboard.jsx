import { Link } from "react-router-dom";
import Page from "../components/Page";

export default function AdminDashboard() {
  return (
    <Page>
      <div className="mx-auto max-w-6xl px-4 py-10 text-white">
        <h2 className="text-2xl font-extrabold">Admin Dashboard</h2>
        <p className="text-white/60 mt-2">Ippo navigation only. Later backend connect pannuvom.</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            to="/admin/products"
            className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition"
          >
            <p className="font-bold">Products</p>
            <p className="text-white/60 text-sm mt-1">Add / Edit / Delete</p>
          </Link>

          <Link
            to="/admin/offers"
            className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition"
          >
            <p className="font-bold">Offers</p>
            <p className="text-white/60 text-sm mt-1">Banner + discount</p>
          </Link>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 opacity-60">
            <p className="font-bold">Orders</p>
            <p className="text-white/60 text-sm mt-1">Later</p>
          </div>
        </div>
      </div>
    </Page>
  );
}
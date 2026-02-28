import Page from "../components/Page";
import { useNavigate } from "react-router-dom";
export default function AdminLogin() {
  const navigate = useNavigate();
  return (
    <Page>
      <div className="mx-auto max-w-6xl px-4 py-12 text-white">
        <div className="max-w-md rounded-3xl border border-white/10 bg-white/5 p-8">
          <h2 className="text-2xl font-extrabold">Admin Login</h2>
          <p className="mt-2 text-white/60 text-sm">Later backend JWT connect pannuvom.</p>

          <div className="mt-6 space-y-3">
            <input className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/30" placeholder="Email" />
            <input type="password" className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/30" placeholder="Password" />
             <button type="button" onClick={() => navigate("/admin/dashboard")}>
      Login
    </button>
          </div>
        </div>
      </div>
    </Page>
  );
}
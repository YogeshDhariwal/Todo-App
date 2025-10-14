import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false); // mobile menu
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [user, setUser] = useState(null);

  // simple form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("authUser");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const saveUser = (u) => {
    setUser(u);
    if (u) localStorage.setItem("authUser", JSON.stringify(u));
    else localStorage.removeItem("authUser");
  };

  async function handleLogin(e) {
    e.preventDefault();
    try {
      // Replace with your backend endpoint
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) throw new Error("Login failed");
      const data = await res.json(); // expect { user, token }
      saveUser(data.user || { email }); // store minimal user until backend ready
      setShowLogin(false);
      setEmail(""); setPassword("");
    } catch (err) {
      alert(err.message || "Login error");
    }
  }

  async function handleSignup(e) {
    e.preventDefault();
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      if (!res.ok) throw new Error("Signup failed");
      const data = await res.json();
      saveUser(data.user || { name, email });
      setShowSignup(false);
      setName(""); setEmail(""); setPassword("");
    } catch (err) {
      alert(err.message || "Signup error");
    }
  }

  function handleLogout() {
    // call backend logout if necessary then clear client state
    saveUser(null);
  }

  return (
    <header className="w-full px-4 sm:px-6 lg:px-0">
      <nav className="max-w-5xl mx-auto mt-6 flex items-center justify-between gap-4 card-glass backdrop-blur-sm border border-white/20 p-3 rounded-xl shadow-md bg-green-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-br from-indigo-500 to-sky-400 text-white font-bold shadow-sm">
            i
          </div>
          <div>
            <div className="text-lg font-semibold tracking-tight text-slate-900">iTask</div>
            <div className="text-xs text-slate-600">Smart Task Manager</div>
          </div>
        </div>

        <ul className="hidden md:flex items-center gap-6 text-slate-700">
          <li className="hover:text-slate-900 cursor-pointer transition">Home</li>
          <li className="hover:text-slate-900 cursor-pointer transition">My Tasks</li>
          <li className="hover:text-slate-900 cursor-pointer transition">About</li>
        </ul>

        <div className="flex items-center gap-3 ml-auto">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="text-sm text-slate-700">Hello, <strong>{user.name || user.email}</strong></div>
              <button onClick={handleLogout} className="px-3 py-1 rounded-md text-sm bg-red-50 text-red-700 hover:bg-red-100">Logout</button>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-3">
              <button onClick={() => setShowLogin(true)} className="px-3 py-1 rounded-md text-sm bg-white/80 text-indigo-600 font-medium hover:brightness-95">Login</button>
              <button onClick={() => setShowSignup(true)} className="px-3 py-1 rounded-md text-sm button-brand">Sign up</button>
            </div>
          )}

          <button
            onClick={() => setOpen(v => !v)}
            aria-expanded={open}
            className="md:hidden p-2 rounded-md bg-white/20 hover:bg-white/30 transition"
            title="Open menu"
          >
            <svg className="w-5 h-5 text-slate-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="max-w-5xl mx-auto mt-2 p-3 card-glass border border-white/10 rounded-lg shadow-sm md:hidden">
          <ul className="flex flex-col gap-2 text-slate-700">
            <li className="p-2 rounded hover:bg-white/5">Home</li>
            <li className="p-2 rounded hover:bg-white/5">My Tasks</li>
            <li className="p-2 rounded hover:bg-white/5">About</li>
            <div className="mt-2 flex gap-2">
              {user ? (
                <>
                  <div className="flex-1 px-3 py-2 rounded-md bg-white/10 text-slate-800 flex items-center justify-center">{user.name || user.email}</div>
                  <button onClick={handleLogout} className="flex-1 px-3 py-2 rounded-md bg-red-100 text-red-700">Logout</button>
                </>
              ) : (
                <>
                  <button onClick={() => { setShowLogin(true); setOpen(false); }} className="flex-1 px-3 py-2 rounded-md bg-white/80 text-indigo-600">Login</button>
                  <button onClick={() => { setShowSignup(true); setOpen(false); }} className="flex-1 px-3 py-2 rounded-md button-brand">Sign up</button>
                </>
              )}
            </div>
          </ul>
        </div>
      )}

      {/* Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowLogin(false)} />
          <form onSubmit={handleLogin} className="relative w-full max-w-md card-glass p-6 rounded-lg z-10">
            <h3 className="text-lg font-semibold mb-3">Login</h3>
            <label className="text-xs text-slate-600">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-2 rounded border my-1" />
            <label className="text-xs text-slate-600 mt-2">Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="w-full p-2 rounded border my-1" />
            <div className="flex gap-2 mt-4">
              <button type="submit" className="px-4 py-2 button-brand">Login</button>
              <button type="button" onClick={() => { setShowLogin(false); setShowSignup(true); }} className="px-4 py-2 bg-gray-100 rounded">Sign up</button>
            </div>
          </form>
        </div>
      )}

      {/* Signup Modal */}
      {showSignup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowSignup(false)} />
          <form onSubmit={handleSignup} className="relative w-full max-w-md card-glass p-6 rounded-lg z-10">
            <h3 className="text-lg font-semibold mb-3">Create account</h3>
            <label className="text-xs text-slate-600">Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full p-2 rounded border my-1" />
            <label className="text-xs text-slate-600 mt-2">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-2 rounded border my-1" />
            <label className="text-xs text-slate-600 mt-2">Password</label>
            <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="w-full p-2 rounded border my-1" />
            <div className="flex gap-2 mt-4">
              <button type="submit" className="px-4 py-2 button-brand">Create</button>
              <button type="button" onClick={() => { setShowSignup(false); setShowLogin(true); }} className="px-4 py-2 bg-gray-100 rounded">Login</button>
            </div>
          </form>
        </div>
      )}
    </header>
  );
};

export default Navbar;


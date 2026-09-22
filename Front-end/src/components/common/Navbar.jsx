import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { logout } from "../../features/auth/authSlice";
import toast from "react-hot-toast";

const Navbar = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = async () => {
    await dispatch(logout());

    setProfileOpen(false);
    setMobileMenuOpen(false);
    toast.success("Logged out successfully")

    navigate("/login");
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-all duration-200 ${
      isActive
        ? "text-[#FF5A36]"
        : "text-[#555555] hover:text-[#FF5A36]"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#eeeeee] bg-white">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* LOGO */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF5A36] text-xl font-bold text-white shadow-sm transition duration-200 hover:scale-105">
            <img src="/favicon.png" alt="logo" />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#1A1A1A]">
              EventHub
            </h1>

            <p className="hidden text-[11px] text-[#8A8A8A] sm:block">
              Discover experiences
            </p>
          </div>
        </Link>

        {/* DESKTOP SEARCH */}
        <div className="hidden flex-1 px-8 lg:block">
          <div className="relative mx-auto max-w-md">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm">
              🔍
            </span>

            <input
              type="text"
              placeholder="Search events..."
              className="w-full rounded-xl border border-[#e8e8e8] bg-[#fafafa] py-3 pl-11 pr-4 text-sm text-[#1A1A1A] outline-none transition focus:border-[#FF5A36] focus:bg-white focus:ring-4 focus:ring-[#FF5A36]/10"
            />
          </div>
        </div>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-7 md:flex">

          <NavLink to="/" className={navLinkClass}>
            Explore
          </NavLink>

          {/* USER */}
          {isAuthenticated && user?.role === "user" && (
            <NavLink to="/my-bookings" className={navLinkClass}>
              My Bookings
            </NavLink>
          )}

          {/* ADMIN */}
          {isAuthenticated && user?.role === "admin" && (
            <>
              <NavLink to="/admin/dashboard" className={navLinkClass}>
                Dashboard
              </NavLink>

              <NavLink to="/admin/events" className={navLinkClass}>
                Events
              </NavLink>

              <NavLink to="/admin/bookings" className={navLinkClass}>
                Bookings
              </NavLink>
            </>
          )}

          {/* GUEST */}
          {!isAuthenticated && (
            <div className="flex items-center gap-4">
              <Link
                to="/login"
                className="text-sm font-semibold text-[#555555] transition hover:text-[#FF5A36]"
              >
                Sign In
              </Link>

              <Link
                to="/register"
                className="rounded-xl bg-[#FF5A36] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-[#e94a29] hover:shadow-md"
              >
                Get Started
              </Link>
            </div>
          )}

          {/* USER PROFILE */}
          {isAuthenticated && (
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-3 rounded-xl border border-[#e8e8e8] bg-white px-2 py-2 transition hover:bg-[#fafafa]"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF0EB] font-bold text-[#FF5A36]">
                  {user?.name?.charAt(0)?.toUpperCase()}
                </div>

                <div className="hidden text-left xl:block">
                  <p className="max-w-28 truncate text-sm font-semibold text-[#1A1A1A]">
                    {user?.name}
                  </p>

                  <p className="text-xs capitalize text-[#8A8A8A]">
                    {user?.role}
                  </p>
                </div>

                <span className="text-xs text-[#8A8A8A]">
                  ▼
                </span>
              </button>

              {/* PROFILE DROPDOWN */}
              {profileOpen && (
                <div className="absolute right-0 mt-3 w-60 overflow-hidden rounded-2xl border border-[#eeeeee] bg-white shadow-xl">

                  <div className="bg-[#FFF8F6] px-5 py-4">
                    <p className="font-semibold text-[#1A1A1A]">
                      {user?.name}
                    </p>

                    <p className="mt-1 truncate text-xs text-[#8A8A8A]">
                      {user?.email}
                    </p>
                  </div>

                  <div className="p-2">
                    {user?.role === "user" && (
                      <Link
                        to="/my-bookings"
                        onClick={() => setProfileOpen(false)}
                        className="block rounded-xl px-4 py-3 text-sm text-[#555555] transition hover:bg-[#FFF0EB] hover:text-[#FF5A36]"
                      >
                        My Bookings
                      </Link>
                    )}

                    
                    <div className="my-2 border-t border-[#eeeeee]" />

                    <button
                      onClick={handleLogout}
                      className="w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-red-500 transition hover:bg-red-50 cursor-pointer"
                    >
                      Logout
                    </button>
                  </div>

                </div>
              )}
            </div>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#e8e8e8] text-xl text-[#1A1A1A] transition hover:bg-[#FFF8F6] md:hidden"
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="border-t border-[#eeeeee] bg-white px-5 py-5 md:hidden">

          <div className="relative mb-5">
            <span className="absolute left-4 top-1/2 -translate-y-1/2">
              🔍
            </span>

            <input
              type="text"
              placeholder="Search events..."
              className="w-full rounded-xl border border-[#e8e8e8] bg-[#fafafa] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#FF5A36]"
            />
          </div>

          <div className="flex flex-col gap-2">

            <NavLink
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-4 py-3 font-medium text-[#555555] hover:bg-[#FFF0EB] hover:text-[#FF5A36]"
            >
              Explore Events
            </NavLink>

            {isAuthenticated && user?.role === "user" && (
              <NavLink
                to="/my-bookings"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-4 py-3 font-medium text-[#555555] hover:bg-[#FFF0EB] hover:text-[#FF5A36]"
              >
                My Bookings
              </NavLink>
            )}
            {isAuthenticated && user?.role === "admin" && (
    <>
        <NavLink
            to="/admin/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-xl px-4 py-3 font-medium text-[#555555] hover:bg-[#FFF0EB] hover:text-[#FF5A36]"
        >
            📊 Dashboard
        </NavLink>

        <NavLink
            to="/admin/events"
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-xl px-4 py-3 font-medium text-[#555555] hover:bg-[#FFF0EB] hover:text-[#FF5A36]"
        >
            🎫 Manage Events
        </NavLink>

        <NavLink
            to="/admin/bookings"
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-xl px-4 py-3 font-medium text-[#555555] hover:bg-[#FFF0EB] hover:text-[#FF5A36]"
        >
            📋 Bookings
        </NavLink>
    </>
)}

            <div className="my-3 border-t border-[#eeeeee]" />

            {!isAuthenticated && (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl border border-[#e8e8e8] px-4 py-3 text-center font-semibold text-[#555555]"
                >
                  Sign In
                </Link>

                <Link
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-xl bg-[#FF5A36] px-4 py-3 text-center font-semibold text-white"
                >
                  Get Started
                </Link>
              </>
            )}

            {isAuthenticated && (
              <>
                <div className="flex items-center gap-3 rounded-xl bg-[#FFF8F6] p-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF5A36] font-bold text-white">
                    {user?.name?.charAt(0)?.toUpperCase()}
                  </div>

                  <div>
                    <p className="font-semibold text-[#1A1A1A]">
                      {user?.name}
                    </p>

                    <p className="text-sm capitalize text-[#8A8A8A]">
                      {user?.role}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="mt-2 rounded-xl border border-red-200 py-3 font-semibold text-red-500 cursor-pointer" 
                >
                  Logout
                </button>
              </>
            )}

          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
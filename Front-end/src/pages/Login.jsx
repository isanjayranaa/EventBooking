import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../features/auth/authSlice";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector(
    (state) => state.auth
  );

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await dispatch(login(formData));

    if (login.fulfilled.match(result)) {
        toast.success(result.payload.message || "Login successful!");
        navigate("/");
    }

    if (login.rejected.match(result)) {
        const message = result.payload || "Login failed";

        if (
            message.toLowerCase().includes("account not verified")
        ) {
            toast.error("Your account is not verified. Please verify your email.");

            navigate("/verify-otp", {
                state: {
                    email: formData.email,
                },
            });

            return;
        }

        toast.error(message);
    }
};

  return (
    <section className="min-h-screen bg-[#FFF8F6]">

      <div className="grid min-h-screen lg:grid-cols-2">

        {/* LEFT SIDE - EVENT EXPERIENCE */}
        <div className="relative hidden overflow-hidden bg-gradient-to-br from-[#FF5A36] via-[#FF704F] to-[#FF8A65] p-12 lg:flex lg:flex-col lg:justify-between">

          {/* BACKGROUND DECORATION */}
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />

          <div className="absolute bottom-10 right-10 h-60 w-60 rounded-full bg-[#FFD5C8]/20 blur-2xl" />

          {/* LOGO */}
          <Link
            to="/"
            className="relative z-10 flex items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl shadow-lg">
              <img src="/favicon.png" alt="logo" />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white">
                EventHub
              </h2>

              <p className="text-sm text-white/70">
                Discover. Book. Experience.
              </p>
            </div>
          </Link>


          {/* HERO CONTENT */}
          <div className="relative z-10 max-w-xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur">
              <span className="animate-pulse">✨</span>
              Thousands of unforgettable experiences
            </div>

            <h1 className="text-5xl font-bold leading-tight text-white xl:text-6xl">
              Your next
              <br />

              <span className="text-[#FFE1D7]">
                unforgettable
              </span>

              <br />
              experience awaits.
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-white/80">
              Discover amazing events, connect with people,
              and create memories that last forever.
            </p>


            {/* STATS */}
            <div className="mt-10 flex gap-10">

              <div>
                <p className="text-2xl font-bold text-white">
                  500+
                </p>

                <p className="mt-1 text-sm text-white/70">
                  Events
                </p>
              </div>


              <div>
                <p className="text-2xl font-bold text-white">
                  10K+
                </p>

                <p className="mt-1 text-sm text-white/70">
                  Attendees
                </p>
              </div>


              <div>
                <p className="text-2xl font-bold text-white">
                  50+
                </p>

                <p className="mt-1 text-sm text-white/70">
                  Cities
                </p>
              </div>

            </div>

          </div>


          {/* EVENT CARDS */}
          <div className="relative z-10 mt-10 flex gap-4">

            <div className="rotate-[-4deg] rounded-2xl bg-white/15 p-4 backdrop-blur">

              <div className="text-3xl">
                🎵
              </div>

              <p className="mt-2 text-sm font-semibold text-white">
                Music
              </p>

            </div>


            <div className="translate-y-6 rounded-2xl bg-white/20 p-4 backdrop-blur">

              <div className="text-3xl">
                💻
              </div>

              <p className="mt-2 text-sm font-semibold text-white">
                Tech
              </p>

            </div>


            <div className="rotate-[4deg] rounded-2xl bg-white/15 p-4 backdrop-blur">

              <div className="text-3xl">
                🎨
              </div>

              <p className="mt-2 text-sm font-semibold text-white">
                Creative
              </p>

            </div>

          </div>

        </div>


        {/* RIGHT SIDE - LOGIN */}
        <div className="flex items-center justify-center px-5 py-10 sm:px-10">

          <div className="w-full max-w-md">

            {/* MOBILE LOGO */}
            <Link
              to="/"
              className="mb-12 flex items-center justify-center gap-3 lg:hidden"
            >

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FF5A36] text-2xl shadow-lg">
                <img src="/favicon.png" alt="" />
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#1A1A1A]">
                  EventHub
                </h2>

                <p className="text-xs text-[#8A8A8A]">
                  Discover. Book. Experience.
                </p>
              </div>

            </Link>


            {/* HEADING */}
            <div>

              <p className="text-sm font-semibold uppercase tracking-widest text-[#FF5A36]">
                Welcome back
              </p>

              <h1 className="mt-3 text-4xl font-bold text-[#1A1A1A] sm:text-5xl">
                Let's get you
                <br />

                <span className="text-[#FF5A36]">
                  back out there.
                </span>
              </h1>

              <p className="mt-5 leading-7 text-[#8A8A8A]">
                Login to discover events and manage
                your upcoming experiences.
              </p>

            </div>


            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="mt-10 space-y-6"
            >

              {/* EMAIL */}
              <div>

                <label className="text-sm font-semibold text-[#1A1A1A]">
                  Email Address
                </label>

                <div className="relative mt-2">

                  <span className="absolute left-4 top-1/2 -translate-y-1/2">
                    ✉️
                  </span>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-2xl border border-gray-200 bg-white py-4 pl-12 pr-4 text-[#1A1A1A] outline-none transition placeholder:text-gray-400 focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/10"
                  />

                </div>

              </div>


              {/* PASSWORD */}
              <div>

                <div className="flex items-center justify-between">

                  <label className="text-sm font-semibold text-[#1A1A1A]">
                    Password
                  </label>

                  <button
                    type="button"
                    className="text-sm font-semibold text-[#FF5A36] hover:underline"
                  >
                    Forgot password?
                  </button>

                </div>


                <div className="relative mt-2">

                  <span className="absolute left-4 top-1/2 -translate-y-1/2">
                    🔒
                  </span>

                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    className="w-full rounded-2xl border border-gray-200 bg-white py-4 pl-12 pr-4 text-[#1A1A1A] outline-none transition placeholder:text-gray-400 focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/10"
                  />

                </div>

              </div>


              {/* ERROR */}
              {error && (

                <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-500">
                  ⚠️ {error}
                </div>

              )}


              {/* LOGIN BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-[#FF5A36] py-4 font-semibold text-white shadow-lg shadow-[#FF5A36]/30 transition hover:-translate-y-0.5 hover:bg-[#E94A29] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              >

                {loading ? (
                  <>
                    <span className="animate-spin">
                      ⏳
                    </span>

                    Logging you in...
                  </>
                ) : (
                  <>
                    Continue to EventHub

                    <span className="transition group-hover:translate-x-1">
                      →
                    </span>
                  </>
                )}

              </button>


            </form>


            {/* DIVIDER */}
            <div className="my-8 flex items-center gap-4">

              <div className="h-px flex-1 bg-gray-200" />

              <span className="text-xs text-[#8A8A8A]">
                NEW TO EVENTHUB?
              </span>

              <div className="h-px flex-1 bg-gray-200" />

            </div>


            {/* REGISTER */}
            <Link
              to="/register"
              className="flex w-full items-center justify-center rounded-2xl border border-[#FF5A36] py-4 font-semibold text-[#FF5A36] transition hover:bg-[#FFF0EB]"
            >
              Create your account ✨
            </Link>


            {/* FOOTER */}
            <p className="mt-8 text-center text-xs leading-6 text-[#AAAAAA]">
              By continuing, you agree to our Terms of Service
              and Privacy Policy.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Login;


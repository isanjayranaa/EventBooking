import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#1A1A1A] text-white">

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* BRAND */}
          <div>

            <Link to="/" className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF5A36] text-xl font-bold">
                E
              </div>

              <div>
                <h2 className="text-xl font-bold">
                  Eventify
                </h2>

                <p className="text-xs text-[#AAAAAA]">
                  Discover experiences
                </p>
              </div>

            </Link>

            <p className="mt-6 max-w-sm leading-7 text-[#AAAAAA]">
              Discover amazing events, book your tickets easily and
              create unforgettable memories with Eventify.
            </p>

          </div>


          {/* EXPLORE */}
          <div>

            <h3 className="mb-5 text-lg font-semibold">
              Explore
            </h3>

            <div className="flex flex-col gap-3">

              <Link
                to="/events"
                className="text-[#AAAAAA] transition hover:text-[#FF5A36]"
              >
                All Events
              </Link>

              <Link
                to="/categories"
                className="text-[#AAAAAA] transition hover:text-[#FF5A36]"
              >
                Categories
              </Link>

              <Link
                to="/events"
                className="text-[#AAAAAA] transition hover:text-[#FF5A36]"
              >
                Featured Events
              </Link>

            </div>

          </div>


          {/* ACCOUNT */}
          <div>

            <h3 className="mb-5 text-lg font-semibold">
              Account
            </h3>

            <div className="flex flex-col gap-3">

              <Link
                to="/login"
                className="text-[#AAAAAA] transition hover:text-[#FF5A36]"
              >
                Sign In
              </Link>

              <Link
                to="/register"
                className="text-[#AAAAAA] transition hover:text-[#FF5A36]"
              >
                Create Account
              </Link>

              <Link
                to="/my-bookings"
                className="text-[#AAAAAA] transition hover:text-[#FF5A36]"
              >
                My Bookings
              </Link>

            </div>

          </div>


          {/* CONTACT */}
          <div>

            <h3 className="mb-5 text-lg font-semibold">
              Stay Connected
            </h3>

            <p className="leading-7 text-[#AAAAAA]">
              Never miss an exciting event.
              Follow us and stay updated.
            </p>

            <div className="mt-5 flex gap-3">

              <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#292929] transition hover:bg-[#FF5A36]">
                f
              </button>

              <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#292929] transition hover:bg-[#FF5A36]">
                𝕏
              </button>

              <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#292929] transition hover:bg-[#FF5A36]">
                in
              </button>

              <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#292929] transition hover:bg-[#FF5A36]">
                ◎
              </button>

            </div>

          </div>

        </div>


        {/* BOTTOM */}
        <div className="mt-14 flex flex-col gap-4 border-t border-[#333333] pt-8 text-sm text-[#888888] sm:flex-row sm:items-center sm:justify-between">

          <p>
            © {new Date().getFullYear()} Eventify. All rights reserved.
          </p>

          <div className="flex gap-6">

            <Link
              to="/privacy"
              className="transition hover:text-[#FF5A36]"
            >
              Privacy
            </Link>

            <Link
              to="/terms"
              className="transition hover:text-[#FF5A36]"
            >
              Terms
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
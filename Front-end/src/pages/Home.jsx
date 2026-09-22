import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import EventCard from "../components/events/EventCard";
import { getEvents } from "../features/events/eventSlice";

const Home = () => {

    const dispatch = useDispatch();

    const { events, loading, error } = useSelector(
        (state) => state.events
    );
    useEffect(() => {
        dispatch(getEvents());
    }, [dispatch]);

    // const featuredEvents = [
    //     {
    //         _id: "1",
    //         title: "Sunburn Music Festival 2026",
    //         description:
    //             "Experience an unforgettable night with music, energy and amazing performances.",
    //         date: "2026-10-20",
    //         location: "Bangalore",
    //         category: "Music",
    //         availableSeats: 120,
    //         totalSeats: 500,
    //         imageUrl:
    //             "https://images.unsplash.com/photo-1492684223066-81342ee5ff30",
    //     },

    //     {
    //         _id: "2",
    //         title: "Tech & Innovation Conference",
    //         description:
    //             "Connect with developers, founders and technology enthusiasts.",
    //         date: "2026-11-05",
    //         location: "Bangalore",
    //         category: "Technology",
    //         availableSeats: 80,
    //         totalSeats: 200,
    //         imageUrl:
    //             "https://images.unsplash.com/photo-1540575467063-178a50c2df87",
    //     },

    //     {
    //         _id: "3",
    //         title: "Creative Design Workshop",
    //         description:
    //             "Learn modern design techniques from industry professionals.",
    //         date: "2026-10-28",
    //         location: "Koramangala",
    //         category: "Workshop",
    //         availableSeats: 25,
    //         totalSeats: 50,
    //         imageUrl:
    //             "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
    //     },
    // ];

    return (
        <main className="overflow-hidden">

            {/* HERO SECTION */}
            <section className="relative bg-[#FFF8F6]">

                <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">

                    {/* LEFT CONTENT */}
                    <div className="relative z-10">

                        {/* Small Badge */}
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#FFD8CC] bg-white px-4 py-2 text-sm font-medium text-[#FF5A36]">
                            <span className="h-2 w-2 rounded-full bg-[#FF5A36]"></span>
                            Discover unforgettable experiences
                        </div>

                        {/* Heading */}
                        <h1 className="text-4xl font-bold leading-tight text-[#1A1A1A] sm:text-5xl lg:text-6xl">
                            Discover Events
                            <br />

                            <span className="text-[#FF5A36]">
                                Worth Experiencing.
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="mt-6 max-w-xl text-base leading-8 text-[#555555] sm:text-lg">
                            Explore exciting concerts, workshops, conferences,
                            parties and unforgettable experiences happening near you.
                        </p>

                        {/* Buttons */}
                        <div className="mt-8 flex flex-col gap-4 sm:flex-row">

                            <Link
                                to="/events"
                                className="rounded-xl bg-[#FF5A36] px-7 py-3.5 text-center font-semibold text-white shadow-lg shadow-[#FF5A36]/20 transition duration-200 hover:-translate-y-1 hover:bg-[#E94A29]"
                            >
                                Explore Events
                            </Link>

                            <Link
                                to="/categories"
                                className="rounded-xl border border-[#E5E5E5] bg-white px-7 py-3.5 text-center font-semibold text-[#1A1A1A] transition hover:border-[#FF5A36] hover:text-[#FF5A36]"
                            >
                                Browse Categories
                            </Link>

                        </div>


                        {/* Stats */}
                        <div className="mt-12 flex items-center justify-between gap-3 sm:gap-12">

                            <div>
                                <h3 className="text-2xl font-bold text-[#1A1A1A]">
                                    100+
                                </h3>

                                <p className="mt-1 text-sm text-[#8A8A8A]">
                                    Events
                                </p>
                            </div>

                            <div className="h-10 w-px bg-[#E5E5E5]" />

                            <div>
                                <h3 className="text-2xl font-bold text-[#1A1A1A]">
                                    50+
                                </h3>

                                <p className="mt-1 text-sm text-[#8A8A8A]">
                                    Experiences
                                </p>
                            </div>

                            <div className="h-10 w-px bg-[#E5E5E5]" />

                            <div>
                                <h3 className="text-2xl font-bold text-[#1A1A1A]">
                                    1K+
                                </h3>

                                <p className="mt-1 text-sm text-[#8A8A8A]">
                                    Bookings
                                </p>
                            </div>

                        </div>

                    </div>


                    {/* RIGHT VISUAL */}
                    <div className="relative">

                        {/* Main Event Card */}
                        <div className="relative mx-auto max-w-lg rounded-3xl bg-white p-5 shadow-2xl shadow-orange-100">

                            {/* Image Placeholder */}
                            {/* Event Image */}
                            <div className="h-80 overflow-hidden rounded-2xl">
                                <img
                                    src="/featured-image.png"
                                    alt="Featured Event"
                                    className="h-full w-full object-cover"
                                />
                            </div>


                            {/* Event Information */}
                            <div className="pt-5">

                                <div className="mb-3 flex items-center justify-between">

                                    <span className="rounded-full bg-[#FFF0EB] px-3 py-1 text-xs font-semibold text-[#FF5A36]">
                                        FEATURED EVENT
                                    </span>

                                    <span className="text-sm text-[#8A8A8A]">
                                        ⭐ 4.9
                                    </span>

                                </div>

                                <h2 className="text-xl font-bold text-[#1A1A1A]">
                                    Create Memories That Last Forever
                                </h2>

                                <p className="mt-2 text-sm text-[#8A8A8A]">
                                    🎉 Bangalore • This Weekend
                                </p>

                            </div>

                        </div>


                        {/* Floating Card */}
                        <div className="absolute -bottom-6 -left-4 hidden rounded-2xl bg-white p-4 shadow-xl sm:block">

                            <p className="text-xs text-[#8A8A8A]">
                                Upcoming Events
                            </p>

                            <p className="mt-1 text-lg font-bold text-[#1A1A1A]">
                                24 Events
                            </p>

                        </div>


                        {/* Decorative Circle */}
                        <div className="absolute -right-10 -top-10 -z-10 h-40 w-40 rounded-full bg-[#FFE2D8]" />

                    </div>

                </div>

            </section>

            {/* POPULAR CATEGORIES */}
            <section className="bg-white py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    {/* Section Heading */}
                    <div className="mb-10">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#FF5A36]">
                            Explore Categories
                        </p>

                        <h2 className="text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
                            Find Events You'll Love
                        </h2>

                        <p className="mt-3 max-w-xl text-[#8A8A8A]">
                            Discover experiences based on your interests and passions.
                        </p>
                    </div>


                    {/* CATEGORY GRID */}
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

                        <div className="group cursor-pointer rounded-2xl border border-[#eeeeee] bg-white p-6 transition duration-300 hover:-translate-y-2 hover:border-[#FF5A36] hover:shadow-lg">
                            <div className="mb-4 text-4xl">🎵</div>
                            <h3 className="font-semibold text-[#1A1A1A] group-hover:text-[#FF5A36]">
                                Music
                            </h3>
                            <p className="mt-1 text-xs text-[#8A8A8A]">
                                Concerts & Shows
                            </p>
                        </div>

                        <div className="group cursor-pointer rounded-2xl border border-[#eeeeee] bg-white p-6 transition duration-300 hover:-translate-y-2 hover:border-[#FF5A36] hover:shadow-lg">
                            <div className="mb-4 text-4xl">💼</div>
                            <h3 className="font-semibold text-[#1A1A1A] group-hover:text-[#FF5A36]">
                                Business
                            </h3>
                            <p className="mt-1 text-xs text-[#8A8A8A]">
                                Conferences
                            </p>
                        </div>

                        <div className="group cursor-pointer rounded-2xl border border-[#eeeeee] bg-white p-6 transition duration-300 hover:-translate-y-2 hover:border-[#FF5A36] hover:shadow-lg">
                            <div className="mb-4 text-4xl">🎨</div>
                            <h3 className="font-semibold text-[#1A1A1A] group-hover:text-[#FF5A36]">
                                Workshops
                            </h3>
                            <p className="mt-1 text-xs text-[#8A8A8A]">
                                Learn & Create
                            </p>
                        </div>

                        <div className="group cursor-pointer rounded-2xl border border-[#eeeeee] bg-white p-6 transition duration-300 hover:-translate-y-2 hover:border-[#FF5A36] hover:shadow-lg">
                            <div className="mb-4 text-4xl">⚽</div>
                            <h3 className="font-semibold text-[#1A1A1A] group-hover:text-[#FF5A36]">
                                Sports
                            </h3>
                            <p className="mt-1 text-xs text-[#8A8A8A]">
                                Games & Fitness
                            </p>
                        </div>

                        <div className="group cursor-pointer rounded-2xl border border-[#eeeeee] bg-white p-6 transition duration-300 hover:-translate-y-2 hover:border-[#FF5A36] hover:shadow-lg">
                            <div className="mb-4 text-4xl">🎉</div>
                            <h3 className="font-semibold text-[#1A1A1A] group-hover:text-[#FF5A36]">
                                Parties
                            </h3>
                            <p className="mt-1 text-xs text-[#8A8A8A]">
                                Celebrate Together
                            </p>
                        </div>

                        <div className="group cursor-pointer rounded-2xl border border-[#eeeeee] bg-white p-6 transition duration-300 hover:-translate-y-2 hover:border-[#FF5A36] hover:shadow-lg">
                            <div className="mb-4 text-4xl">🎭</div>
                            <h3 className="font-semibold text-[#1A1A1A] group-hover:text-[#FF5A36]">
                                Entertainment
                            </h3>
                            <p className="mt-1 text-xs text-[#8A8A8A]">
                                Fun & Culture
                            </p>
                        </div>

                    </div>

                    {/* FEATURED EVENTS */}
                    <section className="bg-[#FFF8F6] py-20">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                            {/* SECTION HEADER */}
                            <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

                                <div>
                                    <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#FF5A36]">
                                        Featured Events
                                    </p>

                                    <h2 className="text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
                                        Experiences You Don't Want to Miss
                                    </h2>

                                    <p className="mt-3 max-w-xl text-[#8A8A8A]">
                                        Explore our handpicked events and discover something
                                        exciting happening around you.
                                    </p>
                                </div>


                                <Link
                                    to="/events"
                                    className="text-sm font-semibold text-[#FF5A36] transition hover:text-[#E94A29]"
                                >
                                    View All Events →
                                </Link>

                            </div>


                            {/* EVENT GRID */}
                            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

                                {loading ? (
  <div className="col-span-full py-10 text-center">
    <p className="text-lg font-semibold text-[#FF5A36]">
      Loading events...
    </p>
  </div>
) : error ? (
  <div className="col-span-full py-10 text-center">
    <p className="text-lg font-semibold text-red-500">
      {error}
    </p>
  </div>
) : events.length === 0 ? (
  <div className="col-span-full py-10 text-center">
    <p className="text-lg font-semibold text-[#1A1A1A]">
      No events available right now.
    </p>
  </div>
) : (
  events.slice(0, 3).map((event) => (
    <EventCard
      key={event._id}
      event={event}
    />
  ))
)}

                            </div>

                        </div>
                    </section>

                    {/* WHY CHOOSE EVENTIFY */}
                    <section className="bg-white py-20">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                            {/* SECTION HEADING */}
                            <div className="mx-auto mb-12 max-w-2xl text-center">

                                <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#FF5A36]">
                                    Why Eventify
                                </p>

                                <h2 className="text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
                                    Everything You Need For A Great Experience
                                </h2>

                                <p className="mt-4 text-[#8A8A8A]">
                                    Discover amazing events, book your seats easily and enjoy
                                    unforgettable experiences.
                                </p>

                            </div>


                            {/* FEATURES */}
                            <div className="grid gap-6 md:grid-cols-3">

                                {/* FEATURE 1 */}
                                <div className="rounded-2xl border border-[#eeeeee] p-8 transition duration-300 hover:-translate-y-2 hover:shadow-lg">

                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0EB] text-3xl">
                                        🎟️
                                    </div>

                                    <h3 className="mt-6 text-xl font-bold text-[#1A1A1A]">
                                        Easy Booking
                                    </h3>

                                    <p className="mt-3 leading-7 text-[#8A8A8A]">
                                        Find your favorite events, choose your seats and complete
                                        your booking in just a few simple steps.
                                    </p>

                                </div>


                                {/* FEATURE 2 */}
                                <div className="rounded-2xl border border-[#eeeeee] p-8 transition duration-300 hover:-translate-y-2 hover:shadow-lg">

                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0EB] text-3xl">
                                        🔒
                                    </div>

                                    <h3 className="mt-6 text-xl font-bold text-[#1A1A1A]">
                                        Secure & Reliable
                                    </h3>

                                    <p className="mt-3 leading-7 text-[#8A8A8A]">
                                        Your bookings and payments are handled securely so you can
                                        focus on enjoying your experience.
                                    </p>

                                </div>


                                {/* FEATURE 3 */}
                                <div className="rounded-2xl border border-[#eeeeee] p-8 transition duration-300 hover:-translate-y-2 hover:shadow-lg">

                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0EB] text-3xl">
                                        ✨
                                    </div>

                                    <h3 className="mt-6 text-xl font-bold text-[#1A1A1A]">
                                        Discover Experiences
                                    </h3>

                                    <p className="mt-3 leading-7 text-[#8A8A8A]">
                                        Explore concerts, workshops, conferences, parties and many
                                        more exciting experiences in one place.
                                    </p>

                                </div>

                            </div>

                        </div>
                    </section>
                </div>
            </section>

        </main>
    );
};

export default Home;
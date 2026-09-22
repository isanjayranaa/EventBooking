import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { getEvents } from "../features/events/eventSlice";
import EventCard from "../components/events/EventCard";
import { fetchMyBookings } from "../features/bookings/bookingSlice";

const Events = () => {
    const dispatch = useDispatch();

    const { events, loading, error } = useSelector(
        (state) => state.events
    );

    const { myBookings } = useSelector(
        (state) => state.booking
    );

    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [sortBy, setSortBy] = useState("newest");

    const categories = [
        "All",
        "Music",
        "Technology",
        "Workshop",
        "Sports",
        "Business",
        "Party",
    ];

    useEffect(() => {
        dispatch(getEvents());
        dispatch(fetchMyBookings());
    }, [dispatch]);

    const filteredEvents = events.filter((event) => {
        const matchesSearch = event.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesCategory =
            selectedCategory === "All" ||
            event.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    const sortedEvents = [...filteredEvents].sort((a, b) => {
        if (sortBy === "newest") {
            return new Date(b.date) - new Date(a.date);
        }

        if (sortBy === "oldest") {
            return new Date(a.date) - new Date(b.date);
        }

        if (sortBy === "name") {
            return a.title.localeCompare(b.title);
        }

        return 0;
    });

    const isEventBooked = (eventId) => {

    return myBookings?.some(
        (booking) =>
            booking.eventId?._id === eventId &&
            booking.status === "CONFIRMED"
    );

};
    return (
        <section className="min-h-screen bg-[#FFF8F6] py-12">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* PAGE HEADER */}
                <div className="mb-6">

                    <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#FF5A36]">
                        Explore Events
                    </p>

                    <h1 className="text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
                        Discover Amazing Experiences
                    </h1>

                    <p className="mt-3 max-w-2xl text-[#8A8A8A]">
                        Explore exciting events, workshops, concerts and experiences
                        happening around you.
                    </p>

                </div>

                {/* SEARCH SECTION */}
                {/* SEARCH & FILTER SECTION */}
                <div className="mb-8 rounded-2xl border border-[#FFE2D8] bg-white p-4 shadow-sm sm:p-5">

                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                        {/* SEARCH */}
                        <div className="relative w-full lg:max-w-xl">

                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg">
                                🔍
                            </span>

                            <input
                                type="text"
                                placeholder="Search events, experiences..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full rounded-xl border border-[#E5E5E5] bg-[#FFF8F6] py-3.5 pl-12 pr-4 text-sm text-[#1A1A1A] outline-none transition focus:border-[#FF5A36] focus:bg-white focus:ring-4 focus:ring-[#FF5A36]/10"
                            />

                        </div>


                        {/* RIGHT SIDE */}
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">

                            {/* EVENT COUNT */}
                            <div className="rounded-xl bg-[#FFF0EB] px-4 py-3 text-center">
                                <span className="text-sm font-semibold text-[#FF5A36]">
                                    {filteredEvents.length}
                                </span>

                                <span className="ml-1 text-sm text-[#8A8A8A]">
                                    Events Found
                                </span>
                            </div>


                            {/* SORT */}
                            <div className="flex items-center gap-2 rounded-xl border border-[#FFE2D8] bg-white px-3 py-1">

                                <span className="text-sm font-medium text-[#8A8A8A]">
                                    Sort:
                                </span>

                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="cursor-pointer bg-transparent py-2 text-sm font-semibold text-[#1A1A1A] outline-none"
                                >
                                    <option value="newest">Newest</option>
                                    <option value="oldest">Oldest</option>
                                    <option value="name">A-Z</option>
                                </select>

                            </div>

                        </div>

                    </div>

                </div>

                {/* CATEGORY FILTER */}
                <div className="mb-8 flex flex-wrap gap-3">

                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${selectedCategory === category
                                ? "bg-[#FF5A36] text-white shadow-md"
                                : "bg-white text-[#555555] hover:bg-[#FFF0EB] hover:text-[#FF5A36]"
                                }`}
                        >
                            {category}
                        </button>
                    ))}

                </div>

                {/* EVENTS GRID */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

                    {loading ? (
                        <div className="col-span-full py-16 text-center">
                            <p className="text-lg font-semibold text-[#FF5A36]">
                                Loading events...
                            </p>
                        </div>

                    ) : error ? (
                        <div className="col-span-full py-16 text-center">
                            <p className="text-lg font-semibold text-red-500">
                                {error}
                            </p>
                        </div>

                    ) : filteredEvents.length === 0 ? (
                        <div className="col-span-full py-16 text-center">

                            <h3 className="text-xl font-bold text-[#1A1A1A]">
                                No Events Available
                            </h3>

                            <p className="mt-2 text-[#8A8A8A]">
                                Check back later for exciting new events.
                            </p>

                        </div>

                    ) : (
                        sortedEvents.map((event) => (
                            <EventCard
                                key={event._id}
                                event={event}
                                isBooked={isEventBooked(event._id)}
                            />
                        ))
                    )}

                </div>

            </div>
        </section>
    );
};

export default Events;
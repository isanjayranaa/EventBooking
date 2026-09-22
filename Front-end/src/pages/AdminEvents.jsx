import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { deleteEvent, getEvents } from "../features/events/eventSlice";
import toast from "react-hot-toast";
import Navbar from "../components/common/Navbar";


const AdminEvents = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();
    


    const {
        events,
        loading,
        error
    } = useSelector(
        (state) => state.events
    );


    useEffect(() => {

        dispatch(getEvents());

    }, [dispatch]);

    //handle delte event 
    const handleDelete = async (eventId) => {
    const confirmed = window.confirm(
        "Are you sure you want to delete this event?"
    );

    if (!confirmed) {
        return;
    }

    const result = await dispatch(
        deleteEvent(eventId)
    );

    if (deleteEvent.fulfilled.match(result)) {
        toast.success(
            result.payload?.message ||
            "Event deleted successfully"
        );

        return;
    }

    if (deleteEvent.rejected.match(result)) {
        toast.error(
            result.payload ||
            "Failed to delete event"
        );
    }
};


    if (loading) {

        return (

            <div className="flex min-h-screen items-center justify-center bg-[#FFF8F6]">

                <p className="text-lg font-semibold text-[#FF5A36]">
                    Loading events...
                </p>

            </div>

        );

    }


    if (error) {

        return (

            <div className="flex min-h-screen items-center justify-center bg-[#FFF8F6]">

                <p className="text-lg font-semibold text-red-500">
                    {error}
                </p>

            </div>

        );

    }


    return (

       <>
        <Navbar/>
         <section className="min-h-screen bg-[#FFF8F6] py-10">

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">


                {/* HEADER */}

                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                    <div>

                        <p className="text-sm font-semibold uppercase tracking-wider text-[#FF5A36]">
                            Admin Panel
                        </p>


                        <h1 className="mt-2 text-3xl font-bold text-[#1A1A1A]">
                            Manage Events
                        </h1>


                        <p className="mt-2 text-[#777777]">
                            Create, update and manage all events.
                        </p>

                    </div>


                    {/* CREATE EVENT */}

                    <button
                        onClick={() =>
                            navigate("/admin/events/create")
                        }
                        className="rounded-xl bg-[#FF5A36] px-6 py-3 font-semibold text-white transition hover:bg-[#E94A29] cursor-pointer"
                    >
                        + Create Event
                    </button>

                </div>


                {/* EVENTS */}

                <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

                    {events.length === 0 ? (

                        <div className="col-span-full rounded-2xl bg-white p-10 text-center">

                            <p className="text-lg text-[#777777]">
                                No events available
                            </p>

                        </div>

                    ) : (

                        events.map((event) => (

                            <div
                                key={event._id}
                                className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-xl"
                            >


                                {/* IMAGE */}

                                <div className="h-48 bg-[#FFF0EB]">

                                    {event.imageUrl ? (

                                        <img
                                            src={event.imageUrl.url}
                                            alt={event.title}
                                            className="h-full w-full object-cover"
                                        />

                                    ) : (

                                        <div className="flex h-full items-center justify-center text-6xl">
                                            🎉
                                        </div>

                                    )}

                                </div>


                                {/* CONTENT */}

                                <div className="p-5">

                                    <span className="text-sm font-semibold text-[#FF5A36]">

                                        {event.category}

                                    </span>


                                    <h2 className="mt-2 text-xl font-bold text-[#1A1A1A]">

                                        {event.title}

                                    </h2>


                                    <p className="mt-3 text-sm text-[#777777]">

                                        📅 {new Date(event.date).toLocaleDateString()}

                                    </p>


                                    <p className="mt-2 text-sm text-[#777777]">

                                        📍 {event.location}

                                    </p>


                                    <p className="mt-4 text-sm font-medium text-[#1A1A1A]">

                                        {event.availableSeats} / {event.totalSeats} seats available

                                    </p>


                                    {/* ACTION BUTTONS */}

                                    <div className="mt-5 grid grid-cols-2 gap-3">

                                        <button
                                            onClick={() =>
                                                navigate(`/admin/events/update-event/${event._id}`)
                                            }
                                            className="rounded-xl border border-[#FF5A36] py-2.5 font-semibold text-[#FF5A36] transition hover:bg-[#FF5A36] hover:text-white cursor-pointer"
                                        >
                                            Edit
                                        </button>


                                        <button
                                        onClick={()=>handleDelete(event._id)}
                                            className="rounded-xl bg-red-50 py-2.5 font-semibold text-red-500 transition hover:bg-red-500 hover:text-white cursor-pointer"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </div>

                        ))

                    )}

                </div>

            </div>

        </section>
       </>

    );

};


export default AdminEvents;
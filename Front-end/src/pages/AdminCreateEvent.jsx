import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { createEvent } from "../features/events/eventSlice";
import toast from "react-hot-toast";
import Navbar from "../components/common/Navbar";

const AdminCreateEvent = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { loading, error } = useSelector(
        (state) => state.events
    );


    // FORM DATA
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        date: "",
        location: "",
        category: "",
        totalSeats: "",
        price: ""
    });


    // IMAGE
    const [image, setImage] = useState(null);

    const [imagePreview, setImagePreview] = useState("");


    // HANDLE FORM CHANGE
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

    };


    // HANDLE IMAGE CHANGE
    const handleImageChange = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        setImage(file);

        setImagePreview(
            URL.createObjectURL(file)
        );

    };


    // REMOVE IMAGE
    const handleRemoveImage = () => {

        setImage(null);

        setImagePreview("");

    };


    // HANDLE SUBMIT
 const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("date", formData.date);
    data.append("location", formData.location);
    data.append("category", formData.category);
    data.append("totalSeats", formData.totalSeats);
    data.append("availableSeats", formData.availableSeats);
    data.append("price", formData.price);
    data.append("eventImage", image);

    const result = await dispatch(createEvent(data));

    if (createEvent.fulfilled.match(result)) {
       toast.success(
            result.payload?.message || "Event created successfully!"
        );

        navigate("/admin/events");
    }
     if (createEvent.rejected.match(result)) {
        toast.error(
            result.payload || "Failed to create event"
        );
    }
};


    return (

        <>
            <Navbar/>
            <section className="min-h-screen bg-[#FFF8F6] py-10 sm:py-14">

            <div className="mx-auto max-w-4xl px-4 sm:px-6">


                {/* BACK BUTTON */}

                <button
                    type="button"
                    onClick={() => navigate("/admin/events")}
                    className="mb-6 text-sm font-semibold text-[#FF5A36] transition hover:text-[#E94A29]"
                >
                    ← Back to Events
                </button>


                {/* FORM CONTAINER */}

                <div className="overflow-hidden rounded-3xl bg-white shadow-sm">


                    {/* HEADER */}

                    <div className="border-b border-[#F0F0F0] p-6 sm:p-8">

                        <p className="text-sm font-semibold uppercase tracking-wider text-[#FF5A36]">
                            Admin Panel
                        </p>


                        <h1 className="mt-2 text-3xl font-bold text-[#1A1A1A] sm:text-4xl">
                            Create New Event
                        </h1>


                        <p className="mt-3 text-[#777777]">
                            Fill in the details below to create and publish a new event.
                        </p>

                    </div>


                    {/* FORM */}

                    <form
                        onSubmit={handleSubmit}
                        className="p-6 sm:p-8"
                    >


                        <div className="space-y-7">


                            {/* EVENT TITLE */}

                            <div>

                                <label className="text-sm font-semibold text-[#1A1A1A]">
                                    Event Title
                                </label>


                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                    placeholder="Enter event title"
                                    className="mt-2 w-full rounded-xl border border-[#E5E5E5] bg-white px-4 py-3 text-[#1A1A1A] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/10"
                                />

                            </div>


                            {/* DESCRIPTION */}

                            <div>

                                <label className="text-sm font-semibold text-[#1A1A1A]">
                                    Event Description
                                </label>


                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    required
                                    rows="5"
                                    placeholder="Describe your event..."
                                    className="mt-2 w-full resize-none rounded-xl border border-[#E5E5E5] bg-white px-4 py-3 text-[#1A1A1A] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/10"
                                />

                            </div>


                            {/* DATE AND LOCATION */}

                            <div className="grid gap-6 md:grid-cols-2">


                                {/* DATE */}

                                <div>

                                    <label className="text-sm font-semibold text-[#1A1A1A]">
                                        Event Date & Time
                                    </label>


                                    <input
                                        type="datetime-local"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleChange}
                                        required
                                        className="mt-2 w-full rounded-xl border border-[#E5E5E5] bg-white px-4 py-3 text-[#1A1A1A] outline-none transition focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/10"
                                    />

                                </div>


                                {/* LOCATION */}

                                <div>

                                    <label className="text-sm font-semibold text-[#1A1A1A]">
                                        Event Location
                                    </label>


                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter event location"
                                        className="mt-2 w-full rounded-xl border border-[#E5E5E5] bg-white px-4 py-3 text-[#1A1A1A] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/10"
                                    />

                                </div>

                            </div>


                            {/* CATEGORY */}

                            <div>

                                <label className="text-sm font-semibold text-[#1A1A1A]">
                                    Event Category
                                </label>


                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                    className="mt-2 w-full cursor-pointer rounded-xl border border-[#E5E5E5] bg-white px-4 py-3 text-[#1A1A1A] outline-none transition focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/10"
                                >

                                    <option value="">
                                        Select a category
                                    </option>

                                    <option value="Music">
                                        Music
                                    </option>

                                    <option value="Technology">
                                        Technology
                                    </option>

                                    <option value="Workshop">
                                        Workshop
                                    </option>

                                    <option value="Sports">
                                        Sports
                                    </option>

                                    <option value="Business">
                                        Business
                                    </option>

                                    <option value="Party">
                                        Party
                                    </option>

                                </select>

                            </div>


                            {/* SEATS AND PRICE */}

                            {/* SEATS AND PRICE */}

                            <div className="grid gap-6 md:grid-cols-3">

                                {/* TOTAL SEATS */}

                                <div>

                                    <label className="text-sm font-semibold text-[#1A1A1A]">
                                        Total Seats
                                    </label>

                                    <input
                                        type="number"
                                        name="totalSeats"
                                        value={formData.totalSeats}
                                        onChange={handleChange}
                                        required
                                        min="1"
                                        placeholder="Example: 100"
                                        className="mt-2 w-full rounded-xl border border-[#E5E5E5] bg-white px-4 py-3 text-[#1A1A1A] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/10"
                                    />

                                </div>


                                {/* AVAILABLE SEATS */}

                                <div>

                                    <label className="text-sm font-semibold text-[#1A1A1A]">
                                        Available Seats
                                    </label>

                                    <input
                                        type="number"
                                        name="availableSeats"
                                        value={formData.availableSeats}
                                        onChange={handleChange}
                                        required
                                        min="1"
                                        max={formData.totalSeats || undefined}
                                        placeholder="Example: 100"
                                        className="mt-2 w-full rounded-xl border border-[#E5E5E5] bg-white px-4 py-3 text-[#1A1A1A] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/10"
                                    />

                                    <p className="mt-2 text-xs text-[#888888]">
                                        Cannot be greater than total seats.
                                    </p>

                                </div>


                                {/* PRICE */}

                                <div>

                                    <label className="text-sm font-semibold text-[#1A1A1A]">
                                        Ticket Price (₹)
                                    </label>

                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        required
                                        min="0"
                                        placeholder="Example: 499"
                                        className="mt-2 w-full rounded-xl border border-[#E5E5E5] bg-white px-4 py-3 text-[#1A1A1A] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#FF5A36] focus:ring-4 focus:ring-[#FF5A36]/10"
                                    />

                                </div>

                            </div>


                            {/* EVENT IMAGE */}

                            <div>

                                <label className="text-sm font-semibold text-[#1A1A1A]">
                                    Event Image
                                </label>


                                <div className="mt-3">


                                    {/* IMAGE PREVIEW */}

                                    {imagePreview ? (

                                        <div className="relative overflow-hidden rounded-2xl border border-[#FFE2D8] bg-[#FFF8F6]">

                                            <img
                                                src={imagePreview}
                                                alt="Event Preview"
                                                className="h-64 w-full object-cover sm:h-80"
                                            />


                                            <button
                                                type="button"
                                                onClick={handleRemoveImage}
                                                className="absolute right-4 top-4 rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:bg-red-600"
                                            >
                                                Remove Image
                                            </button>

                                        </div>

                                    ) : (

                                        <label
                                            htmlFor="event-image"
                                            className="flex h-56 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#FFB7A5] bg-[#FFF8F6] transition hover:border-[#FF5A36] hover:bg-[#FFF0EB]"
                                        >

                                            <div className="text-5xl">
                                                📷
                                            </div>


                                            <p className="mt-4 font-semibold text-[#1A1A1A]">
                                                Upload Event Image
                                            </p>


                                            <p className="mt-2 text-sm text-[#8A8A8A]">
                                                Click here to select an image
                                            </p>


                                            <p className="mt-1 text-xs text-[#AAAAAA]">
                                                PNG, JPG, JPEG or WEBP
                                            </p>

                                        </label>

                                    )}


                                    {/* HIDDEN FILE INPUT */}

                                    <input
                                        id="event-image"
                                        type="file"
                                        accept="image/png, image/jpeg, image/jpg, image/webp"
                                        onChange={handleImageChange}
                                        className="hidden"
                                    />

                                </div>

                            </div>


                            {/* BUTTONS */}

                            <div className="flex flex-col-reverse gap-3 border-t border-[#F0F0F0] pt-7 sm:flex-row sm:justify-end">


                                {/* CANCEL */}

                                <button
                                    type="button"
                                    onClick={() => navigate("/admin/events")}
                                    className="rounded-xl border border-[#E5E5E5] px-6 py-3 font-semibold text-[#666666] transition hover:bg-[#FFF8F6] cursor-pointer"
                                >
                                    Cancel
                                </button>


                                {/* CREATE */}

                                <button
                                    type="submit"
                                     disabled={loading}
                                    className="rounded-xl bg-[#FF5A36] px-7 py-3 font-semibold text-white shadow-sm transition hover:bg-[#E94A29] hover:shadow-md cursor-pointer"
                                >
                                    {loading ? "Creating Event..." : "Create Event"}
                                </button>

                            </div>

                        </div>

                    </form>

                </div>

            </div>

        </section>
        </>

    );

};

export default AdminCreateEvent;

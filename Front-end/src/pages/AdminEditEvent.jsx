import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";

import {
    getSingleEvent,
    updateEvent,
} from "../features/events/eventSlice";

const AdminEditEvent = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { eventId } = useParams();

    const {
        selectedEvent,
        loading,
        error,
    } = useSelector((state) => state.events);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        date: "",
        location: "",
        category: "",
        totalSeats: "",
        availableSeats: "",
        price: "",
    });

    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState("");
    const [removeImage, setRemoveImage] = useState(false);


    // GET EVENT

    useEffect(() => {
        if (eventId) {
            dispatch(getSingleEvent(eventId));
        }
    }, [dispatch, eventId]);

    // PREFILL FORM

    useEffect(() => {
        if (selectedEvent) {
            setFormData({
                title: selectedEvent.title || "",
                description: selectedEvent.description || "",
                date: selectedEvent.date
                    ? selectedEvent.date.slice(0, 16)
                    : "",
                location: selectedEvent.location || "",
                category: selectedEvent.category || "",
                totalSeats: selectedEvent.totalSeats ?? "",
                availableSeats: selectedEvent.availableSeats ?? "",
                price: selectedEvent.price ?? "",
            });

            setImagePreview(
                selectedEvent.imageUrl?.url ||
                selectedEvent.imageUrl ||
                ""
            );

            setImage(null);
            setRemoveImage(false);
        }
    }, [selectedEvent]);


    // HANDLE INPUT

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // =========================
    // HANDLE IMAGE
    // =========================

    const handleImageChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        // Frontend image validation
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/jpg",
            "image/webp",
        ];

        if (!allowedTypes.includes(file.type)) {
            toast.error(
                "Only JPG, JPEG, PNG and WEBP images are allowed"
            );

            e.target.value = "";
            return;
        }

        // 5MB validation
        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size must be less than 5MB");

            e.target.value = "";
            return;
        }

        setImage(file);
        setRemoveImage(false);

        const previewUrl = URL.createObjectURL(file);

        setImagePreview(previewUrl);
    };

    // REMOVE IMAGE

    const handleRemoveImage = () => {
        setImage(null);
        setImagePreview("");
        setRemoveImage(true);

        // Reset file input
        const fileInput = document.getElementById("event-image");

        if (fileInput) {
            fileInput.value = "";
        }
    };

    // SUBMIT

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Basic validation
        if (!formData.title.trim()) {
            toast.error("Event title is required");
            return;
        }

        if (!formData.description.trim()) {
            toast.error("Event description is required");
            return;
        }

        if (!formData.date) {
            toast.error("Event date and time is required");
            return;
        }

        if (!formData.location.trim()) {
            toast.error("Event location is required");
            return;
        }

        if (!formData.category) {
            toast.error("Please select an event category");
            return;
        }

        if (!formData.totalSeats) {
            toast.error("Total seats are required");
            return;
        }

        if (!formData.availableSeats && formData.availableSeats !== 0) {
            toast.error("Available seats are required");
            return;
        }

        if (Number(formData.availableSeats) > Number(formData.totalSeats)) {
            toast.error(
                "Available seats cannot be greater than total seats"
            );
            return;
        }

        if (
            formData.price === "" ||
            Number(formData.price) < 0
        ) {
            toast.error("Please enter a valid event price");
            return;
        }

        // CREATE FORMDATA

        const data = new FormData();

        data.append("title", formData.title);
        data.append("description", formData.description);
        data.append("date", formData.date);
        data.append("location", formData.location);
        data.append("category", formData.category);
        data.append("totalSeats", formData.totalSeats);
        data.append("availableSeats", formData.availableSeats);
        data.append("price", formData.price);

        // Tell backend whether image should be removed
        data.append(
            "removeImage",
            removeImage ? "true" : "false"
        );

        // Only send image when a NEW image was selected
        if (image) {
            data.append("eventImage", image);
        }

        // UPDATE EVENT

        const result = await dispatch(
            updateEvent({
                eventId,
                formData: data,
            })
        );

        if (updateEvent.fulfilled.match(result)) {
            toast.success(
                result.payload?.message ||
                "Event updated successfully"
            );

            navigate("/admin/events");
            return;
        }

        if (updateEvent.rejected.match(result)) {
            toast.error(
                result.payload ||
                "Failed to update event"
            );
        }
    };

    // =========================
    // LOADING
    // =========================

    if (loading && !selectedEvent) {
        return (
            <section className="min-h-screen bg-[#FFF8F6] px-4 py-10">
                <div className="mx-auto max-w-7xl">
                    <div className="flex min-h-[500px] items-center justify-center">
                        <div className="text-center">

                            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#FF5A36] border-t-transparent" />

                            <p className="text-sm text-[#666666]">
                                Loading event...
                            </p>

                        </div>
                    </div>
                </div>
            </section>
        );
    }

    // =========================
    // EVENT NOT FOUND
    // =========================

    if (!loading && !selectedEvent) {
        return (
            <section className="min-h-screen bg-[#FFF8F6] px-4 py-10">
                <div className="mx-auto flex min-h-[500px] max-w-7xl items-center justify-center">

                    <div className="text-center">

                        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFE8E1] text-3xl">
                            ⚠️
                        </div>

                        <h2 className="text-xl font-bold text-[#1A1A1A]">
                            Event not found
                        </h2>

                        <p className="mt-2 text-sm text-[#777777]">
                            {error || "Unable to load this event."}
                        </p>

                        <button
                            type="button"
                            onClick={() => navigate("/admin/events")}
                            className="mt-6 rounded-xl bg-[#FF5A36] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#E94A29]"
                        >
                            Back to Events
                        </button>

                    </div>

                </div>
            </section>
        );
    }

    return (
        <section className="min-h-screen bg-[#FFF8F6] py-6 sm:py-8 lg:py-10">

            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* =========================
                    HEADER
                ========================= */}

                <div className="mb-6 sm:mb-8">

                    <button
                        type="button"
                        onClick={() => navigate("/admin/events")}
                        className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-[#666666] transition hover:text-[#FF5A36]"
                    >
                        ← Back to Events
                    </button>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">

                        <div>
                            <h1 className="text-2xl font-bold tracking-tight text-[#1A1A1A] sm:text-3xl lg:text-4xl">
                                Edit Event
                            </h1>

                            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#777777] sm:text-base">
                                Update your event details, image,
                                pricing and seat availability.
                            </p>
                        </div>

                        <div className="hidden rounded-xl border border-[#F1E5E1] bg-white px-4 py-3 shadow-sm sm:block">
                            <p className="text-xs font-medium text-[#999999]">
                                Event ID
                            </p>

                            <p className="mt-1 max-w-[220px] truncate text-xs font-semibold text-[#555555]">
                                {eventId}
                            </p>
                        </div>

                    </div>
                </div>

                {/* =========================
                    FORM
                ========================= */}

                <form
                    onSubmit={handleSubmit}
                    className="overflow-hidden rounded-2xl border border-[#F1E5E1] bg-white shadow-sm"
                >

                    <div className="p-5 sm:p-7 lg:p-10">

                        <div className="grid gap-8 lg:grid-cols-[320px_1fr] lg:gap-10">

                            {/* =========================
                                IMAGE SECTION
                            ========================= */}

                            <div>

                                <label className="mb-3 block text-sm font-semibold text-[#1A1A1A]">
                                    Event Image
                                </label>

                                <div className="overflow-hidden rounded-2xl border border-dashed border-[#E5D6D0] bg-[#FFF8F6]">

                                    {imagePreview ? (
                                        <div className="relative aspect-[4/3]">

                                            <img
                                                src={imagePreview}
                                                alt="Event preview"
                                                className="h-full w-full object-cover"
                                            />

                                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent p-3 pt-12">

                                                <button
                                                    type="button"
                                                    onClick={handleRemoveImage}
                                                    className="rounded-lg bg-white px-3 py-2 text-xs font-semibold text-[#D64545] shadow-md transition hover:bg-[#FFF5F5]"
                                                >
                                                    Remove
                                                </button>

                                            </div>

                                        </div>
                                    ) : (
                                        <label
                                            htmlFor="event-image"
                                            className="flex aspect-[4/3] cursor-pointer flex-col items-center justify-center px-5 text-center transition hover:bg-[#FFF2EE]"
                                        >

                                            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFE8E1] text-2xl">
                                                📷
                                            </div>

                                            <p className="text-sm font-semibold text-[#333333]">
                                                Upload event image
                                            </p>

                                            <p className="mt-2 max-w-[220px] text-xs leading-5 text-[#888888]">
                                                JPG, JPEG, PNG or WEBP
                                                <br />
                                                Maximum size 5MB
                                            </p>

                                        </label>
                                    )}

                                </div>

                                {/* Hidden Input */}

                                <input
                                    id="event-image"
                                    type="file"
                                    accept="image/png, image/jpeg, image/jpg, image/webp"
                                    onChange={handleImageChange}
                                    className="hidden"
                                />

                                {/* Choose Image */}

                                <label
                                    htmlFor="event-image"
                                    className="mt-3 block cursor-pointer rounded-xl border border-[#E8DDD8] bg-white px-4 py-3 text-center text-sm font-semibold text-[#555555] transition hover:border-[#FF5A36] hover:text-[#FF5A36]"
                                >
                                    {image
                                        ? "Change Image"
                                        : imagePreview
                                            ? "Change Image"
                                            : "Choose Image"}
                                </label>

                                {/* Image Status */}

                                <div className="mt-3 rounded-xl bg-[#FFF8F6] px-4 py-3">

                                    {removeImage ? (
                                        <p className="text-xs leading-5 text-[#D64545]">
                                            Image will be removed when
                                            you update the event.
                                        </p>
                                    ) : image ? (
                                        <p className="text-xs leading-5 text-[#555555]">
                                            New image selected. It will be
                                            uploaded when you update the event.
                                        </p>
                                    ) : (
                                        <p className="text-xs leading-5 text-[#888888]">
                                            Leave the image unchanged or
                                            choose a new image.
                                        </p>
                                    )}

                                </div>

                            </div>

                            {/* =========================
                                FORM FIELDS
                            ========================= */}

                            <div className="space-y-5">

                                {/* TITLE */}

                                <div>

                                    <label
                                        htmlFor="title"
                                        className="mb-2 block text-sm font-semibold text-[#333333]"
                                    >
                                        Event Title
                                    </label>

                                    <input
                                        id="title"
                                        name="title"
                                        type="text"
                                        value={formData.title}
                                        onChange={handleChange}
                                        placeholder="Enter event title"
                                        className="w-full rounded-xl border border-[#E5DDD9] bg-white px-4 py-3 text-sm text-[#1A1A1A] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#FF5A36] focus:ring-2 focus:ring-[#FF5A36]/10"
                                    />

                                </div>

                                {/* DESCRIPTION */}

                                <div>

                                    <label
                                        htmlFor="description"
                                        className="mb-2 block text-sm font-semibold text-[#333333]"
                                    >
                                        Description
                                    </label>

                                    <textarea
                                        id="description"
                                        name="description"
                                        rows="5"
                                        value={formData.description}
                                        onChange={handleChange}
                                        placeholder="Describe your event..."
                                        className="w-full resize-none rounded-xl border border-[#E5DDD9] bg-white px-4 py-3 text-sm leading-6 text-[#1A1A1A] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#FF5A36] focus:ring-2 focus:ring-[#FF5A36]/10"
                                    />

                                </div>

                                {/* DATE + LOCATION */}

                                <div className="grid gap-5 md:grid-cols-2">

                                    <div>

                                        <label
                                            htmlFor="date"
                                            className="mb-2 block text-sm font-semibold text-[#333333]"
                                        >
                                            Date & Time
                                        </label>

                                        <input
                                            id="date"
                                            name="date"
                                            type="datetime-local"
                                            value={formData.date}
                                            onChange={handleChange}
                                            className="w-full rounded-xl border border-[#E5DDD9] bg-white px-4 py-3 text-sm text-[#1A1A1A] outline-none transition focus:border-[#FF5A36] focus:ring-2 focus:ring-[#FF5A36]/10"
                                        />

                                    </div>

                                    <div>

                                        <label
                                            htmlFor="location"
                                            className="mb-2 block text-sm font-semibold text-[#333333]"
                                        >
                                            Location
                                        </label>

                                        <input
                                            id="location"
                                            name="location"
                                            type="text"
                                            value={formData.location}
                                            onChange={handleChange}
                                            placeholder="Event location"
                                            className="w-full rounded-xl border border-[#E5DDD9] bg-white px-4 py-3 text-sm text-[#1A1A1A] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#FF5A36] focus:ring-2 focus:ring-[#FF5A36]/10"
                                        />

                                    </div>

                                </div>

                                {/* CATEGORY + PRICE */}

                                <div className="grid gap-5 md:grid-cols-2">

                                    <div>

                                        <label
                                            htmlFor="category"
                                            className="mb-2 block text-sm font-semibold text-[#333333]"
                                        >
                                            Category
                                        </label>

                                        <select
                                            id="category"
                                            name="category"
                                            value={formData.category}
                                            onChange={handleChange}
                                            className="w-full rounded-xl border border-[#E5DDD9] bg-white px-4 py-3 text-sm text-[#1A1A1A] outline-none transition focus:border-[#FF5A36] focus:ring-2 focus:ring-[#FF5A36]/10"
                                        >
                                            <option value="">
                                                Select category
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

                                    <div>

                                        <label
                                            htmlFor="price"
                                            className="mb-2 block text-sm font-semibold text-[#333333]"
                                        >
                                            Price
                                        </label>

                                        <div className="relative">

                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-medium text-[#777777]">
                                                ₹
                                            </span>

                                            <input
                                                id="price"
                                                name="price"
                                                type="number"
                                                min="0"
                                                value={formData.price}
                                                onChange={handleChange}
                                                placeholder="0"
                                                className="w-full rounded-xl border border-[#E5DDD9] bg-white py-3 pl-9 pr-4 text-sm text-[#1A1A1A] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#FF5A36] focus:ring-2 focus:ring-[#FF5A36]/10"
                                            />

                                        </div>

                                    </div>

                                </div>

                                {/* SEATS */}

                                <div className="grid gap-5 md:grid-cols-2">

                                    <div>

                                        <label
                                            htmlFor="totalSeats"
                                            className="mb-2 block text-sm font-semibold text-[#333333]"
                                        >
                                            Total Seats
                                        </label>

                                        <input
                                            id="totalSeats"
                                            name="totalSeats"
                                            type="number"
                                            min="1"
                                            value={formData.totalSeats}
                                            onChange={handleChange}
                                            placeholder="Total seats"
                                            className="w-full rounded-xl border border-[#E5DDD9] bg-white px-4 py-3 text-sm text-[#1A1A1A] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#FF5A36] focus:ring-2 focus:ring-[#FF5A36]/10"
                                        />

                                    </div>

                                    <div>

                                        <label
                                            htmlFor="availableSeats"
                                            className="mb-2 block text-sm font-semibold text-[#333333]"
                                        >
                                            Available Seats
                                        </label>

                                        <input
                                            id="availableSeats"
                                            name="availableSeats"
                                            type="number"
                                            min="0"
                                            value={formData.availableSeats}
                                            onChange={handleChange}
                                            placeholder="Available seats"
                                            className="w-full rounded-xl border border-[#E5DDD9] bg-white px-4 py-3 text-sm text-[#1A1A1A] outline-none transition placeholder:text-[#AAAAAA] focus:border-[#FF5A36] focus:ring-2 focus:ring-[#FF5A36]/10"
                                        />

                                    </div>

                                </div>

                                {/* EVENT INFO */}

                                <div className="rounded-xl border border-[#F1E5E1] bg-[#FFFCFB] p-4">

                                    <div className="flex gap-3">

                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFE8E1] text-sm">
                                            ℹ️
                                        </div>

                                        <div>

                                            <p className="text-sm font-semibold text-[#333333]">
                                                Event information
                                            </p>

                                            <p className="mt-1 text-xs leading-5 text-[#888888]">
                                                Updating the available seats
                                                should reflect the actual
                                                remaining capacity of this event.
                                            </p>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* =========================
                        FOOTER
                    ========================= */}

                    <div className="flex flex-col-reverse gap-3 border-t border-[#F1E5E1] bg-[#FFFCFB] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7 lg:px-10">

                        <p className="hidden text-xs text-[#999999] sm:block">
                            Changes will be saved to your event.
                        </p>

                        <div className="flex w-full flex-col-reverse gap-3 sm:w-auto sm:flex-row">

                            <button
                                type="button"
                                onClick={() =>
                                    navigate("/admin/events")
                                }
                                disabled={loading}
                                className="w-full rounded-xl border border-[#E2D8D4] px-6 py-3 text-sm font-semibold text-[#555555] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full rounded-xl bg-[#FF5A36] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#E94A29] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                            >
                                {loading ? (
                                    <span className="inline-flex items-center justify-center gap-2">

                                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />

                                        Updating Event...

                                    </span>
                                ) : (
                                    "Update Event"
                                )}
                            </button>

                        </div>

                    </div>

                </form>

            </div>

        </section>
    );
};

export default AdminEditEvent;
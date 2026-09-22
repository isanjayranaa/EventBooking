import { Link } from "react-router-dom";

const EventCard = ({ event, isBooked }) => {
  const {
    _id,
    title,
    description,
    date,
    location,
    category,
    availableSeats,
    totalSeats,
    imageUrl,
  } = event;

  return (
    <div className="group overflow-hidden rounded-2xl border border-[#eeeeee] bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl">

      {/* EVENT IMAGE */}
      {/* EVENT IMAGE */}
      <div className="relative h-56 overflow-hidden bg-[#FFF0EB]">

        {imageUrl ? (
          <img
            src={imageUrl.url}
            alt={title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FF5A36] to-[#FF8A65]">

            <span className="text-6xl">
              🎉
            </span>

            <p className="mt-3 text-sm font-semibold text-white">
              {category || "Event"}
            </p>

          </div>
        )}

        {/* CATEGORY */}
        <div className="absolute left-4 top-4">
          <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#FF5A36] shadow-sm">
            {category}
          </span>
        </div>

        {/* SEATS */}
        <div className="absolute bottom-4 right-4">
          <span className="rounded-lg bg-[#1A1A1A]/80 px-3 py-1.5 text-xs font-medium text-white backdrop-blur">
            {availableSeats} seats left
          </span>
        </div>

      </div>


      {/* EVENT CONTENT */}
      <div className="p-5">

        {/* DATE */}
        <p className="text-sm font-semibold text-[#FF5A36]">
          {new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </p>


        {/* TITLE */}
        <h3 className="mt-2 line-clamp-1 text-lg font-bold text-[#1A1A1A]">
          {title}
        </h3>


        {/* DESCRIPTION */}
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#8A8A8A]">
          {description}
        </p>


        {/* LOCATION */}
        <div className="mt-4 flex items-center gap-1 text-sm text-[#555555]">
          <span>📍</span>

          <span className="line-clamp-1">
            {location}
          </span>
        </div>


        {/* DIVIDER */}
        <div className="my-5 border-t border-[#eeeeee]" />


        {/* FOOTER */}
        <div className="flex items-center justify-between">

          <div>
            <p className="text-xs text-[#8A8A8A]">
              Availability
            </p>

            <p className="text-sm font-semibold text-[#1A1A1A]">
              {availableSeats} / {totalSeats} seats
            </p>
          </div>


          {isBooked ? (

            <button
              disabled
              className="w-1/2 rounded-xl bg-green-100 px- py-3 font-semibold text-green-600 cursor-not-allowed"
            >
              ✓ Booked
            </button>

          ) : (

            <Link
              to={`/events/${_id}`}
              className="block w-1/2 rounded-xl bg-[#FF5A36] px- py-3 text-center font-semibold text-white transition hover:bg-[#E94A29]"
            >
              View Details
            </Link>

          )}

        </div>

      </div>

    </div>
  );
};

export default EventCard;
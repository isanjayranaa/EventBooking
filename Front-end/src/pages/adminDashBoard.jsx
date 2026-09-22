import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchDashboardStats } from "../features/admin/adminSlice";
import Navbar from "../components/common/Navbar";

const AdminDashboard = () => {

    const dispatch = useDispatch();

    const {
        stats,
        loading,
        error
    } = useSelector(
        (state) => state.admin
    );


    useEffect(() => {

        dispatch(fetchDashboardStats());

    }, [dispatch]);


    // LOADING
    if (loading) {

        return (

            <div className="flex min-h-screen items-center justify-center bg-[#FFF8F6] px-4">

                <div className="text-center">

                    <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#FF5A36]/20 border-t-[#FF5A36]"></div>

                    <p className="text-sm font-semibold text-[#FF5A36] sm:text-lg">
                        Loading dashboard...
                    </p>

                </div>

            </div>
        );

    }


    // ERROR
    if (error) {

        return (

            <div className="flex min-h-screen items-center justify-center bg-[#FFF8F6] px-4">

                <div className="w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-sm sm:p-8">

                    <div className="mb-4 text-4xl">
                        ⚠️
                    </div>

                    <p className="text-sm font-semibold text-red-500 sm:text-lg">
                        {error}
                    </p>

                </div>

            </div>

        );

    }


    return (

        <>
            <Navbar/>
            <section className="min-h-screen bg-[#FFF8F6] py-6 sm:py-8 lg:py-10">

            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">


                {/* HEADER */}

                <div>

                    <p className="text-xs font-semibold uppercase tracking-wider text-[#FF5A36] sm:text-sm">
                        Admin Panel
                    </p>


                    <h1 className="mt-2 text-2xl font-bold leading-tight text-[#1A1A1A] sm:text-3xl lg:text-4xl">
                        Dashboard Overview
                    </h1>


                    <p className="mt-2 max-w-2xl text-sm leading-6 text-[#777777] sm:mt-3 sm:text-base">
                        Monitor your events, bookings and revenue.
                    </p>

                </div>


                {/* STATS */}

                <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">


                    {/* USERS */}

                    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6">

                        <div className="flex items-center justify-between gap-4">

                            <div>

                                <p className="text-xs font-medium text-[#8A8A8A] sm:text-sm">
                                    Total Users
                                </p>

                                <h2 className="mt-2 text-2xl font-bold text-[#1A1A1A] sm:mt-3 sm:text-3xl">
                                    {stats?.totalUsers || 0}
                                </h2>

                            </div>

                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-xl sm:h-12 sm:w-12">
                                👥
                            </div>

                        </div>

                    </div>


                    {/* EVENTS */}

                    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6">

                        <div className="flex items-center justify-between gap-4">

                            <div>

                                <p className="text-xs font-medium text-[#8A8A8A] sm:text-sm">
                                    Total Events
                                </p>

                                <h2 className="mt-2 text-2xl font-bold text-[#1A1A1A] sm:mt-3 sm:text-3xl">
                                    {stats?.totalEvents || 0}
                                </h2>

                            </div>

                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-xl sm:h-12 sm:w-12">
                                🎫
                            </div>

                        </div>

                    </div>


                    {/* BOOKINGS */}

                    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6">

                        <div className="flex items-center justify-between gap-4">

                            <div>

                                <p className="text-xs font-medium text-[#8A8A8A] sm:text-sm">
                                    Total Bookings
                                </p>

                                <h2 className="mt-2 text-2xl font-bold text-[#1A1A1A] sm:mt-3 sm:text-3xl">
                                    {stats?.totalBookings || 0}
                                </h2>

                            </div>

                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-xl sm:h-12 sm:w-12">
                                📋
                            </div>

                        </div>

                    </div>


                    {/* REVENUE */}

                    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md sm:p-6">

                        <div className="flex items-center justify-between gap-4">

                            <div className="min-w-0">

                                <p className="text-xs font-medium text-[#8A8A8A] sm:text-sm">
                                    Total Revenue
                                </p>

                                <h2 className="mt-2 break-words text-2xl font-bold text-[#FF5A36] sm:mt-3 sm:text-3xl">
                                    ₹{stats?.totalRevenue || 0}
                                </h2>

                            </div>

                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-xl sm:h-12 sm:w-12">
                                💰
                            </div>

                        </div>

                    </div>

                </div>


                {/* MOBILE FRIENDLY INFO */}

                <div className="mt-6 rounded-2xl border border-orange-100 bg-white p-5 shadow-sm sm:mt-8 sm:p-6">

                    <h2 className="text-base font-bold text-[#1A1A1A] sm:text-lg">
                        Quick Overview
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-[#777777]">
                        Use the admin panel to manage events, monitor bookings,
                        users and revenue.
                    </p>

                </div>


            </div>

        </section>
        </>

    );

};


export default AdminDashboard;
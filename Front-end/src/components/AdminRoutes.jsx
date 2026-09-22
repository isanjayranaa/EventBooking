import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const AdminRoute = ({ children }) => {

    const {
        user,
        isAuthenticated,
        authLoading
    } = useSelector(
        (state) => state.auth
    );


    if (authLoading) {

        return (
            <div className="flex min-h-screen items-center justify-center">
                Loading...
            </div>
        );

    }


    if (!isAuthenticated) {

        return (
            <Navigate
                to="/login"
                replace
            />
        );

    }


    if (user?.role !== "admin") {

        return (
            <Navigate
                to="/"
                replace
            />
        );

    }


    return children;

};


export default AdminRoute;
import { lazy, useContext, useEffect } from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import { AppContext } from '../App'
import { useAuth } from "../functions/AuthProvider";

// Each page is its own chunk; the Suspense boundary in App.jsx shows the loader.
const NotFound = lazy(() => import('./errors/NotFound'))
const Home = lazy(() => import('./Home'))
const Login = lazy(() => import('./Login'))
const Register = lazy(() => import('./Register'))
const Verify = lazy(() => import('./Verify'))
const Reset = lazy(() => import('./Reset'))
const Test = lazy(() => import('./Test'))
const ProfileRoutes = lazy(() => import('./Profile/ProfileRoutes'))
const About = lazy(() => import('./About'))
const ViewProjects = lazy(() => import('./ViewProjects'))


function UserRoutes() {
    // Routes for admin pages. To add authenication so that only admins can access these pages, add a check for the user's role in the UserContext
    const { setAdminPage } = useContext(AppContext);
    const { user } = useAuth();

    useEffect(() => {
        setAdminPage(false)
    }, [])

    return (
        <Routes>
            <Route path="*" element={<NotFound />} />
            <Route path="/" element={<Home />} />
            <Route path="/login" element={!user ? <Login /> : <Navigate to={"/"} />} />
            <Route path="/register" element={!user ? <Register /> : <Navigate to={"/"} />} />
            <Route path="/verify" element={<Verify />} />
            <Route path="/reset" element={<Reset />} />
            <Route path="/test" element={<Test />} />
            <Route path="/profile/*" element={<ProfileRoutes />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<ViewProjects />} />
        </Routes>
    )
}

export default UserRoutes
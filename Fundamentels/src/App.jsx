//Import Layout
import MasterLayout from "./components/layout/MasterLayout";
import SimpleLayout from "./components/layout/SimpleLayout";
//Import Pages
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import NotFound from "./pages/NotFound";
import CourseDetails from "./pages/CourseDetails";
import Users from "./pages/Users";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./pages/Profile";
import Products from "./pages/Products";
import { useLocation } from "react-router";
function App() {
  const location = useLocation();
  return (
    <>
      <Routes>
        <Route element={<MasterLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/users" element={<Users />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
          <Route path="/products" element={<Products key={location.key} />}/>
          <Route path="/login" element={<Login />} />
        </Route>
        <Route element={<SimpleLayout />}>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;

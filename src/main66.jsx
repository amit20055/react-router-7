import { Routes, Route, Navigate } from "react-router";
import About58 from "./About58";
import Home58 from "./Home58";
import Navbar60 from "./navbar60";
import Login61 from "./login61";
import Pagenot_found61 from "./pageNot_found61";
import College62 from "./college62";
import Student62 from "./student62";
import Department62 from "./deparment62";
import Details62 from "./collegedetails62";
import User65 from "./user65";
import UserDetail65 from "./userDetail65";

function Main66() {
  return (
    <>
      {/* <Navbar60/> */}

      <Routes>
        <Route element={<Navbar60 />}>
          <Route path="/" element={<Home58 />} />
         
          <Route path='/users/list?' element={<User65/>} />

          <Route path="/users/:id/name?" element={<UserDetail65/>} />
          <Route path="/about" element={<About58 />} />
          <Route path="/login" element={<Login61 />} />
        </Route>

        <Route path="/college" element={<College62 />}>
          <Route index element={<Student62 />} />
          <Route path="deparment" element={<Department62 />} />
          <Route path="collegedetails" element={<Details62 />} />
        </Route>

        <Route path="/*" element={<Pagenot_found61 />} />
        <Route path="/*" element={<Navigate to="/login" />} />
      </Routes>
    </>
  );
}

export default Main66;

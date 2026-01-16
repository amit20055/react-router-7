import { Routes ,Route, Navigate} from "react-router"
import About58 from "./About58"
import Home58 from "./Home58"
import Navbar60 from "./navbar60"
import Login61 from "./login61"
import Pagenot_found61 from "./pageNot_found61"

function Main61() {

  return (
    <>
    <Navbar60/>
      <Routes>
        <Route path="/" element={<Home58/>} />
         <Route path="/about" element={<About58/>} />
         <Route path="/login" element={<Login61/>} />
         <Route path="/*" element={<Pagenot_found61/>} />
         <Route path="/*" element={<Navigate to ="/login" />} />
      </Routes >
    </>
  )
}

export default Main61;
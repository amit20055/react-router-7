import { Routes ,Route} from "react-router"
import About58 from "./About58"
import Home58 from "./Home58"
import Navbar58 from "./nvabar"

function Main59() {

  return (
    <>
    <Navbar58/>
      <Routes>
        <Route path="/" element={<Home58/>} />
         <Route path="/about" element={<About58/>} />
      </Routes >
    </>
  )
}

export default Main59;
import { NavLink, Link, Outlet} from "react-router";

function College62() {

  return (
    <div className="college" style={{textAlign:'center'}} >
      <h1>College Page</h1>
      <h3><Link to="/">Go Back To Home</Link></h3>
      <NavLink className="link" to="" >Student</NavLink>
      <NavLink className="link" to="deparment" >Deparment</NavLink>
      <NavLink className="link" to="collegedetails" >College Details</NavLink>
      <Outlet/>
   </div>
  )
}

export default College62;
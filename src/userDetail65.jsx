import { useParams } from "react-router";
import {Link} from"react-router"

function UserDetail65() {
    const paramsData=useParams();
    
  return (
    <>
      <h1>Users Detail Page</h1>
      <h2>Users id is:{paramsData.id}</h2>
      <h3><Link to="/users">Back</Link></h3>
      
    </>
  )
}

export default UserDetail65;
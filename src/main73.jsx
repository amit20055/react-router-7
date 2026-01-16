import { NavLink, Route,Routes} from "react-router";
import UserList73 from "./user-List73";
import UserAdd73 from "./userAdd73";
import './index70.css'
import UserEdit76 from "./userEdit76";



export default function Main73(){
    

    
    return(
        <div>
            <ul className="NavList">
                <li><NavLink to="/">List</NavLink></li>
                <li><NavLink to="/add">Add User</NavLink></li>
            </ul>
    
        <Routes>
            <Route path="/" element={<UserList73/>}/>
            <Route path="/add" element={<UserAdd73/>}/>
            <Route path="/edit/:id" element={<UserEdit76/>}/>
        </Routes>
        </div>
    )
}
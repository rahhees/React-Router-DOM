import React from "react";
import { Link } from "react-router-dom";

function Login(){
    return(
        <div>
            <form>
            <input type="text" placeholder="Enter the Name"/><br></br>
            <input type= "password" placeholder="Enter the Password"/><br></br>
            <Link to='/home'> <button type="button">Login</button></Link>
           </form>
        </div>

    )

}
export default Login
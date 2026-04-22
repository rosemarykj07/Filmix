import React from "react";
import  './register.css';

function RegisterContents(){
    return(
        <>
            <div id="register">
                <h1 style={{color:"white"}}>Register Here</h1>
                <div className="reg">
                    <input className="tb" type="text" placeholder="Enter your name" name="nm"/><br /><br />
                    <input className="tb" type="email" placeholder="Enter your Email" name="eml" /><br /><br />
                    <input className="tb" type="password" placeholder="Enter your Password" name="psd" /><br /><br />
                    <button className="btn" type="submit">Register</button>
                </div>
            </div>
        </>
    );
}
export default RegisterContents;
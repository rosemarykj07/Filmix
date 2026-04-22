import React from "react";
import  './register.css';

function LoginContents(){
    return(
        <>
            <div id="register">
                <h1 style={{color:"white"}}>Login</h1><br />
                <div className="reg">
                    <input className="tb" type="email" placeholder="Enter your Email" name="eml" /><br /><br />
                    <input className="tb" type="password" placeholder="Enter your Password" name="psd" /><br /><br />
                    <button className="btn" type="submit">Login</button>
                </div>
            </div>
        </>
    );
}
export default LoginContents;
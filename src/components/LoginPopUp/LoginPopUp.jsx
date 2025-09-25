import React, { useState } from 'react'
import './LoginPopUp.css'
import { assets } from '../../assets/assets'

const LoginPopUp = ({setShowLogin}) => {

    const [currState, setCurrState] = useState("Sign Up")
  return (
    <div className='login-popup'>
        <form className="login-popup-container">
            <div className="login-popup-title">
                <h2>{currState}</h2>
                <img onClick={()=>setShowLogin(false)} src={assets.cross_icon} alt="" />
            </div>
            <div className="login-popup-inputs">
                {currState==="Login"?<></>:<input type="text" placeholder='Your name' required/>}
                <input type="email" placeholder='Your Email' required />
                <input type="password" placeholder='Password' required />
            </div>
            <button>{currState==="Sign Up" ?"Create account":"Login"}</button>
            <div className="login-popup-condition">
                <input type="checkbox" required />
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Temporibus delectus saepe minima fugit earum illum asperiores aut iusto qui ratione. Ipsam ullam veritatis nulla, magnam quaerat voluptate esse architecto est.</p>
            </div>
            {currState==="Login"
            ?            <p>Create a new account? <span onClick={()=>setCurrState("Sign In")}>Click Here</span></p>
            :            <p>Aleady have an account? <span onClick={()=>setCurrState("Login")}>Login here</span></p>

            }
        </form>
    </div>
  )
}

export default LoginPopUp
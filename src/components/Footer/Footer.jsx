import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
const Footer = () => {
  return (
    <div className='footer' id='footer'>

        <div className="footer-content">

            <div className="footer-content-left">
                <img src={assets.logo} alt="" />
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vitae repellendus iste esse fugiat ipsam pariatur? Voluptate qui nisi quod! Soluta nulla sequi iure quidem quis sapiente quasi delectus optio hic.</p>
                <div className="footer-social-icons">
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                </div>
            </div>

            <div className="footer-content-center">
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>Sobre nós</li>
                    <li>Entregas</li>
                    <li>Política de Privacidade</li>
                </ul>
            </div>

            <div className="footer-content-right">
                <h2>FALE CONOSCO</h2>
                <ul>
                    <li>+244 925 605 339</li>
                    <li>contact@tomato.com</li>
                </ul>
            </div>

        </div>
        <hr/>
        <p className="footer-copyright">Copyright 2024 @ paularestaurant.com @ Todos os direitos reservados</p>
    </div>
  )
}

export default Footer
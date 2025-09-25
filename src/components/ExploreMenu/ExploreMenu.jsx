import React from 'react'
import './ExploreMenu.css'
import { menu_list} from '../../assets/assets'

const ExploreMenu = ({category, setCategory}) => {

  return (
    <div className='explore-menu' id='explore-menu'>
        <h1>Explore o nosso Menu!</h1>
        <p className='explore-menu-text'>escolha entre um menu diversificado com uma deliciosa variedade de pratos elaborados com os melhores ingredientes e experiência culinária. Nossa missão é satisfazer seus desejos e elevar sua experiência gastronômica, uma refeição deliciosa de cada vez. </p>
        <div className="explore-menu-list">{menu_list.map((item, index)=>{
            return(
                <div onClick={()=>setCategory(prev=>prev===item.menu_name?"All":item.menu_name)} key={index} className="explore-menu-list-item">
                    <img className={category===item.menu_name?"active":""} src={item.menu_image} alt=""/>
                    <p>{item.menu_name}</p>
                </div>
            )
        }
    )}

        </div>
        <hr />
    </div>
  )
}

export default ExploreMenu
import React from 'react'
import { Link } from 'react-router-dom';
export const BannerBox = (props) => {
  return (
    <div className="box bannerBox">
        <Link to="/"> 
        <img src={props.img} alt="banner" className='w-full'/>
        </Link>
    </div>
  )
}

export default BannerBox;
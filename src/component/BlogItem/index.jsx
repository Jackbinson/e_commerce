import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faClock, faAngleRight } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
const BlogItem = () => {
  return (
    <div className='blogItem group'>
        <div className="imgWrapper w-full overflow-hidden rounded-md cursor-pointer relative">
            <img src="https://havenly.com/blog/wp-content/uploads/2021/08/bohemian-bedroom.jpeg" className="w-full transtion-all group-hover:scale-105 group-hover:rotate-1" alt="blog image" />

            <span className="flex items-center justify-center text-black absolute bottom-[15px] right-[15px] z-50 bg-primary rounded-md p-1 text-[12px] font-[500] gap-3">
                <FontAwesomeIcon icon={faClock} className='text-[16px]' /> 5 APIRAL 2023
            </span>
        </div>
        <div className="info py-4">
            <h2 className='text-[18px] font-[500] texst-black'> 
                <Link to="/" className='link'>Transform Your Home: The Latest Furniture Trends for 2025  </Link>
            </h2>
            <p className='text-[14px] text-[#555] mt-2 text-[rgba(0,0,0,0.8)]'> Stay ahead of the curve with our expert insights on the hottest furniture trends of 2025. From sustainable materials to multifunctional designs,...</p>
            <Link className='link font-[500] text-[14px] flex items-center gap-1'> Read More <FontAwesomeIcon icon={faAngleRight}/></Link>
 </div>  
    </div>
  )
}

export default BlogItem
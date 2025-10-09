import React from 'react';
import { Link } from 'react-router-dom';
import Rating from '@mui/material/Rating';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart, faCompressAlt, faCodeCompare } from '@fortawesome/free-solid-svg-icons';
import "./style.css";
export const ProductItem = () => {
    return (
        <div className="productItem rounded-md overflow-hidden border-1 border-[rgba(0,0,0,0.1)] flex-grow gap-2 py-3">
            <div className="group imgWrapper w-auto  overflow-hidden rounded-md shadow-2xl relative">
            <Link to={"/"}>
                <div className="img h-auto overflow-hidden ">
                <img
                    src="https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-m1z4bo2sgoez54@resize_w450_nl.webp"
                    alt="product_image"
                />
                <img
                    src="https://down-vn.img.susercontent.com/file/vn-11134207-7ras8-mcamhd84my4y6b@resize_w450_nl.webp"
                    alt="product_image"
                    className='absolute top-0 left-0 opacity-0 group-hover:opacity-100 transition-all duration-300'
                />
                </div>
            </Link>
                <span className='discount flex w-auto items-center absolute top-[10px] left-[10px] z-50 bg-primary text-white rounded-md font-[450]'>10$ </span>
                <div className="actions absolute top-[-200px] left-[135px] transition-all duration-1000 z-50 flex items-center gap-2 flex-col  transition-all group-hover:top-[10px] opacity-0 group-hover:opacity-100">
                  
                    <button className='!w-[10%] !h-[45px] !min-w-[45px] rounded-full bg-white text-black hover:bg-primary hover:text-white'>
                        <FontAwesomeIcon icon={faHeart} />
                    </button>
                    <button className='!w-[10%] !h-[45px] !min-w-[45px] rounded-full bg-white text-black hover:bg-primary hover:text-white'>
                        <FontAwesomeIcon icon={faCompressAlt} />
                    </button>
                    <button className='!w-[10%] !h-[45px] !min-w-[45px] rounded-full bg-white text-black hover:bg-primary hover:text-white'>
                        <FontAwesomeIcon icon={faCodeCompare} />
                    </button>
                </div>
            </div>
            <div className="info p-3 py-5 text-left bg-[(#f8f8ff)]">
                <h6 className="text-[14px]">
                    <Link to="/" className="Link transition-all">T shirt for girls</Link>
                </h6>
                <h3 className="text-[16px] title">
                    <Link to="/" className="Link transition-all">A t shirt white color</Link>
                </h3>
                <Rating name="size-small" defaultValue={4} size="small" />
                <div className="flex items-center gap-2">
                    <span className='oldPrice line-through'> $58.00 </span>
                    <span className='oldPrice text-primary'> $58.00 </span>
                </div>
            </div>
        </div>
    );
};

export default ProductItem;
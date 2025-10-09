import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTruckFast, faWallet, faGift, faHeadset, faMessage, faRotateLeft } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import Button from '@mui/material/Button';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
const Footer = () => {
  return (
    <footer className="py-6 bg-white w-full">
      <div className="max-w-screen-xl mx-auto">
        <div className="flex items-center justify-center gap-5 py-8 pb-8">
          <div className="col flex items-center justify-center flex-col group w-[15%]">
            <FontAwesomeIcon icon={faTruckFast} className="text-[50px] transition-all group-hover:text-primary group-hover:-translate-y-1" />
            <h3 className="text-[16px] font-[600] mt-3">Free Shipping</h3>
            <p className="text-[12px] font-[500]">For all Orders Over $100</p>
          </div>
          <div className="col flex items-center justify-center flex-col group w-[15%]">
            <FontAwesomeIcon icon={faRotateLeft} className="text-[50px] transition-all group-hover:text-primary group-hover:-translate-y-1" />
            <h3 className="text-[16px] font-[600] mt-3">30 Days Returns</h3>
            <p className="text-[12px] font-[500]">For an Exchange Product</p>
          </div>
          <div className="col flex items-center justify-center flex-col group w-[15%]">
            <FontAwesomeIcon icon={faWallet} className="text-[50px] transition-all group-hover:text-primary group-hover:-translate-y-1" />
            <h3 className="text-[16px] font-[600] mt-3">Secured Payment</h3>
            <p className="text-[12px] font-[500]">Payment Cards Accepted</p>
          </div>
          <div className="col flex items-center justify-center flex-col group w-[15%]">
            <FontAwesomeIcon icon={faGift} className="text-[50px] transition-all group-hover:text-primary group-hover:-translate-y-1" />
            <h3 className="text-[16px] font-[600] mt-3">Special Gifts</h3>
            <p className="text-[12px] font-[500]">Our First Product Order</p>
          </div>
          <div className="col flex items-center justify-center flex-col group w-[15%]">
            <FontAwesomeIcon icon={faHeadset} className="text-[50px] transition-all group-hover:text-primary group-hover:-translate-y-1" />
            <h3 className="text-[16px] font-[600] mt-3">Support 24/7</h3>
            <p className="text-[12px] font-[500]">Contact us Anytime</p>
          </div>
        </div>
        <br/>
      </div>

      <hr />

      <div className="footer flex py-8 gap-">
        <div className="part1 w-[25%] border-r border-[rgba(0,0,0,0.2)]">
          <h2 className="text-[20px] font-[600] mb-4">Contact us</h2>
          <p className="text-[13px] font-[400] pb-4">VNM F.A.S.T - Mega Super store 134</p>
          <Link className="link text-[13px]" to="mailto:someone@example.com">sales@yourcompany.com</Link>
          <span className="text-[16px] font-[600] block w-full mt-3 mb-5 text-primary">(+91) 8385-324-210</span>
          <div className="flex items-center gap-2">
            <FontAwesomeIcon icon={faMessage} className="text-[30px] text-primary" />
            <span className='text-[20px] font-[600]'>Online Chat<br />Get Expert Help</span>
          </div>
        </div>
        <div className="part2 w-[30%] flex">
          <div className="part2_col1 w-[100%]">
            <h2 className="text-[18px] font-[600] mb-4">Products</h2>
            <ul>
              <li className='list-none text-[14px] w-full mb-2'>
                <Link to="/" className='link'>Price drop</Link>
              </li>
              <li className='list-none text-[14px] w-full mb-2'>
                <Link to="/" className='link'>New Products</Link>
              </li>
              <li className='list-none text-[14px] w-full mb-2'>
                <Link to="/" className='link'>Best sales</Link>
              </li>
              <li className='list-none text-[14px] w-full mb-2'>
                <Link to="/" className='link'>Contact us</Link>
              </li>
              <li className='list-none text-[14px] w-full mb-2'>
                <Link to="/" className='link'>Sitemap</Link>
              </li>
              <li className='list-none text-[14px] w-full mb-2'>
                <Link to="/" className='link'>Stores</Link>
              </li>
            </ul>
          </div>
          <div className="part2_col1 w-[100%]">
            <h2 className="text-[18px] font-[600] mb-4">Our Products</h2>
            <ul>
              <li className='list-none text-[14px] w-full mb-2'>
                <Link to="/" className='link'>Delivery</Link>
              </li>
              <li className='list-none text-[14px] w-full mb-2'>
                <Link to="/" className='link'>Legal Notice</Link>
              </li>
              <li className='list-none text-[14px] w-full mb-2'>
                <Link to="/" className='link'>Terms and conditions of use</Link>
              </li>
              <li className='list-none text-[14px] w-full mb-2'>
                <Link to="/" className='link'>About us</Link>
              </li>
              <li className='list-none text-[14px] w-full mb-2'>
                <Link to="/" className='link'>Secure payment</Link>
              </li>
              <li className='list-none text-[14px] w-full mb-2'>
                <Link to="/" className='link'>Stores</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="part2 w-[35%] flex pl-8 flex-col pr-8">
            <h2 className="text-[18px] font-[600] ">Subscribe to newsletter</h2>
            <p> Subscribe to our latest newsletter to get news about special discounts. </p>
              <form className='mt-5'>
                <input type="text" className="w-full h-[45px] border outline-none pl-4 pr-4 rounded-sm mb-4 focus:border-[rgba(0,0,0,0.3)]" placeholder='Your Email Address'/>
                <Button className='btn-org'>SUBSCRIBE</Button>
                <FormControlLabel control={<Checkbox defaultChecked/>} label="I agree to the terms and conditions and privacy policy"></FormControlLabel>
              </form>
          </div>
      </div>
      <div className="bottomStrip border-t border-[rgba(0,0,0,0.2)] py-3 bg-white">
        <div className="max-w-screen-xl mx-auto flex items-center justify-between">
          <ul className='flex items-center gap-2'>
            <li className='list-none'>
              <Link to="/" target="_blank" className='w-[35px] h-[35px] rounded-full border border-[rgba(0,0,0,0.1)] flex items-center justify-center group hover:bg-primary transition-all'>
              <FaFacebook size={25} className='text-[15px] group-hover:text-white'/>
              </Link>
            </li>
            <li className='list-none'>
              <Link to="/" target="_blank" className='w-[35px] h-[35px] rounded-full border border-[rgba(0,0,0,0.1)] flex items-center justify-center group hover:bg-primary transition-all'>
              <FaInstagram size={25} className='text-[15px] group-hover:text-white'/>
              </Link>
            </li>
            <li className='list-none'>
              <Link to="/" target="_blank" className='w-[35px] h-[35px] rounded-full border border-[rgba(0,0,0,0.1)] flex items-center justify-center group hover:bg-primary transition-all'>
              <FaTwitter size={25} className='text-[15px] group-hover:text-white'/>
              </Link>
            </li>
            <li className='list-none'>
              <Link to="/" target="_blank" className='w-[35px] h-[35px] rounded-full border border-[rgba(0,0,0,0.1)] flex items-center justify-center group hover:bg-primary transition-all'>
              <FaYoutube size={25} className='text-[15px] group-hover:text-white'/>
              </Link>
            </li>
          </ul>
          <span className="text-[13px] text-gray-500 text-center mb-0">© 2025 Your Company. All rights reserved.</span>
          <div className="flex items-center">
            <img src="https://ecommerce-frontend-view.netlify.app/carte_bleue.png" alt="carte_bleue" />
            <img src="https://ecommerce-frontend-view.netlify.app/visa.png" alt="carte_bleue" />
            <img src="https://ecommerce-frontend-view.netlify.app/master_card.png" alt="carte_bleue" />
            <img src="https://ecommerce-frontend-view.netlify.app/paypal.png" alt="carte_bleue" />
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
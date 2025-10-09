import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/img/Logo.png';
import Search from '../Search';
import '../header/style.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCartShopping, faHeart } from '@fortawesome/free-solid-svg-icons';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import Navigation from './Navigation';
import Button from '@mui/material/Button';
export const Header = () => {
  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-white shadow">
      {/* Top Strip */}
      <div className="top-strip py-2 border-t border-gray-300 border-b w-full">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="w-[30%]">
              <p className="text-sm font-bold">
                Get up to <span className="gradient">50%</span> off new season styles, limited time only
              </p>
            </div>
            <div className="top_page flex items-center justify-end w-[70%]">
              <ul className="flex items-center gap-4">
                <li className="help text-black font-medium list-none">
                  <Link to="/help-center">Help Center</Link>
                </li>
                <li className="order text-black font-medium list-none">
                  <Link to="/order-tracking">Order Tracking</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="header py-2">
        <div className="container mx-auto px-4 md:px-20 flex items-center justify-between">
          {/* Logo */}
          <div className="w-[20%] flex items-center">
            <img src={logo} alt="Logo" className="h-auto w-[80%] scale-100" />
          </div>

          {/* Search Centered */}
          <div className="flex-1 justify-center mx-[10%] p-1">
            <div className="w-full max-w-[80%]">
              <Search />
            </div>
          </div>

          {/* Login / Register / Cart */}
          <div className="header_icon w-[30%] flex items-center container justify-end text-sm font-bold text-[200%]">
            <ul className="flex items-center gap-5 w-auto">
                <li className="cart_icon list-none">
                <Link to="/cart">
                <Button
                  sx={{
                  color: 'black',
                  width: '40px',
                  height: '40px',
                  minWidth: '40px',  // Prevents default MUI min width of 64px
                  borderRadius: '50%',
                  padding: 0,
                }}>
                  <FontAwesomeIcon icon={faCartShopping} className="text-xl w-auto transition" />
                </Button>
                </Link>
              </li>
                <li className="heart_icon list-none">
                <Link to="/cart">
            <Button
                sx={{
                  color: 'black',
                  width: '40px',
                  height: '40px',
                  minWidth: '40px',  // Prevents default MUI min width of 64px
                  borderRadius: '50%',
                  padding: 0,
                }}
            >
              <FontAwesomeIcon icon={faHeart} className="text-base transition" />
            </Button>
                </Link>
              </li>
                <li className="user_icon list-none">
                <Link to="/cart">
                <Button
                sx={{
                  color: 'black',
                  width: '40px',
                  height: '40px',
                  minWidth: '40px',  // Prevents default MUI min width of 64px
                  borderRadius: '50%',
                  padding: 0,
                }}>
                  <FontAwesomeIcon icon={faUser} className="text-xl w-auto transition" />
                </Button>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <Navigation/>
    </header>
  );
};

export default Header;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '@mui/material/Button';
import { faBars, faAngleDown } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import CategoryPanel from './CategoryPanel';
import free_shipping from '../../../assets/img/Free_shipping.png';
import './style.css';

const navItems = [
  { name: 'Home', link: '/' },
  {
    name: 'Fashion',
    link: '/',
    submenu: [
      {
        name: 'Men',
        link: '/fashion/men',
        inner_submenu: [
          { name: 'Clothing', link: '/fashion/clothing' },
          { name: 'Footwear', link: '/fashion/footwear' },
          { name: 'Watch', link: '/fashion/watch' },
        ],
      },
      { name: 'Women', 
        link: '/fashion/women',
        inner_submenu: [
          { name: 'Clothing', link: '/fashion/clothing'},
          { name: 'Footwear', link: '/fashion/footwear' },
          { name: 'Jewery', link: '/fashion/jewery' },
        ],
      },
      { name: 'Kids', link: '/fashion/kids',
        inner_submenu: [
          { name: 'Clothing', link: '/fashion/kids/clothing' },
          { name: 'Footwear', link: '/fashion/kids/footwear' },
          { name: 'Toys', link: '/fashion/kids/toys' },
        ]
       },
    ],
  },
  {
    name: 'Electronics',
    link: '/',
    submenu: [
      { name: 'Mobile Phones', link: '/electronics/mobile-phones' },
      { name: 'Laptops', link: '/electronics/laptops' },
      { name: 'Cameras', link: '/electronics/cameras' },
      { name: 'Accessories', link: '/electronics/accessories' },
    ],
  },
  { name: 'Essentials', link: '/' },
  { name: 'Sports', link: '/' },
  { name: 'Groceries', link: '/' },
  { name: 'BabyCare', link: '/' },
];

const Navigation = () => {
  const [openCategoryPanel, setIsOpenCatPanel] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const [openInnerSubmenu, setOpenInnerSubmenu] = useState(null);

  const handleOpenCategoryPanel = () => {
    setIsOpenCatPanel(true);
  };

  return (
    <>
      <nav className="-mt-7 border-t border-gray-200 bg-white z-30 relative">
        <div className="container flex items-center justify-end p-1 py-0 gap-5">
          <div className="col_1 flex-[1] w-[30%] text-black">
            <Button sx={{ color: 'black' }} onClick={handleOpenCategoryPanel}>
              <span className="flex items-center gap-2">
                <FontAwesomeIcon icon={faBars} className="text-[18px]" />
                Shop&nbsp;by&nbsp;Categories
                <FontAwesomeIcon icon={faAngleDown} className="text-[18px]" />
              </span>
            </Button>
          </div>

          <div className="col_2 flex-[3] w-[60%]">
            <ul className="flex items-center gap-9">
              {navItems.map((item, index) => (
                <li
                  key={index}
                  className="list-none relative"
                  onMouseEnter={() => setOpenSubmenu(index)}
                  onMouseLeave={() => {
                    setOpenSubmenu(null);
                    setOpenInnerSubmenu(null);
                  }}
                >
                  <Button sx={{ color: 'black' }}>
                    <Link
                      to={item.link}
                      className="link transition text-[15px] font-[500]"
                    >
                      {item.name}
                    </Link>
                  </Button>

                  {item.submenu && openSubmenu === index && (
                    <ul className="nav-submenu submenu-animate absolute left-0 top-full bg-white shadow-lg rounded min-w-[200px] z-50">
                      {item.submenu.map((sub, subIdx) => (
                        <li
                          key={subIdx}
                          className="relative"
                          onClick={(e) => {
                            if (sub.inner_submenu) {
                              e.preventDefault();
                              setOpenInnerSubmenu(
                                subIdx === openInnerSubmenu ? null : subIdx
                              );
                            }
                          }}
                          onMouseLeave={() => setOpenInnerSubmenu(null)}
                        >
                          <Link
                            to={sub.link}
                            className="block px-4 py-2 text-black hover:bg-gray-100 transition"
                          >
                            {sub.name}
                          </Link>

                          {sub.inner_submenu && openInnerSubmenu === subIdx && (
                            <ul className="nav-submenu absolute left-full top-0 bg-white shadow-lg rounded min-w-[180px] z-50">
                              {sub.inner_submenu.map((inner, innerIdx) => (
                                <li key={innerIdx}>
                                  <Link
                                    to={inner.link}
                                    className="block px-4 py-2 text-black hover:bg-gray-100 transition"
                                  >
                                    {inner.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="col_3 flex-[1] w-[50%] ml-[100px]">
            <img
              src={free_shipping}
              alt="free_shipping_img"
              className="transform scale-150 h-[80px] w-auto"
            />
          </div>
        </div>
      </nav>

      <CategoryPanel
        openCategoryPanel={setIsOpenCatPanel}
        isOpenCatPanel={openCategoryPanel}
      />
    </>
  );
};

export default Navigation;

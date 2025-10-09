import React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import { Button } from '@mui/material';
import { IoCloseSharp } from 'react-icons/io5';
import { FaAngleDoubleDown, FaChevronDown, FaChevronLeft, FaAngleDoubleLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { PiSneakerMoveDuotone } from 'react-icons/pi';
import { GiSandal, GiBoots, GiHighHeel } from 'react-icons/gi';
import './style.css';

const CategoryPanel = (props) => {
  const [isFashionOpen, setIsFashionOpen] = React.useState(false);
  const [isFOpen, setIsFOpen] = React.useState(false);
  const [isElectronicsOpen, setIsElectronicsOpen] = React.useState(false);
  const [isPhonesOpen, setIsPhonesOpen] = React.useState(false);
  const [isLaptopOpen, setIsLaptopOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    props.setIsOpenCatPanel(newOpen);
  };

  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" className="categoryPanel">
      <h3 className="p-3 text-[16px] font-[500] flex items-center justify-between">
        Show By Categories
        <IoCloseSharp className="cursor-pointer text-[20px]" onClick={toggleDrawer(false)} />
      </h3>
        <div className="scroll">
        <ul className="w-full">
          {/* Fashion Category - moved to top */}
          <li className="list-none flex flex-col relative">
            <Button
              onClick={() => setIsFashionOpen((open) => !open)}
              sx={{
                width: '100%',
                textAlign: 'left',
                color: 'black',
                justifyContent: 'flex-start',
                padding: '3px',
                fontSize: '20px',
                position: 'relative'
              }}
              endIcon={
                isFashionOpen
                  ? <FaAngleDoubleDown className="absolute top-[10px] right-[15px] cursor-pointer" />
                  : <FaAngleDoubleLeft className="absolute top-[10px] right-[15px] cursor-pointer" />
              }
            >
              Fashion
            </Button>
            <ul
              className={`submenu transition-max-height duration-300 overflow-hidden bg-white pl-3`}
              style={{
                maxHeight: isFashionOpen ? '500px' : '0',
                paddingTop: isFashionOpen ? '10px' : '0',
                marginBottom: 0,
              }}
            >
              <li className="list-none flex flex-col relative w-full">
                <div className="w-full relative">
                  <Button
                    onClick={() => setIsFOpen((open) => !open)}
                    sx={{
                      width: '100%',
                      textAlign: 'left',
                      color: 'black',
                      justifyContent: 'flex-start',
                      padding: '3px',
                      fontSize: '18px',
                      position: 'relative'
                    }}
                    endIcon={
                      isFOpen
                        ? <FaChevronDown className="absolute top-[10px] right-[15px] cursor-pointer" />
                        : <FaChevronLeft className="absolute top-[10px] right-[15px] cursor-pointer" />
                    }
                  >
                    Footwear
                  </Button>
                  <ul
                    className={`inner_submenu transition-max-height duration-300 overflow-hidden bg-white pl-3`}
                    style={{
                      maxHeight: isFOpen ? '500px' : '0',
                      paddingTop: isFOpen ? '10px' : '0',
                      marginBottom: 0,
                    }}
                  >
                    {[
                      { name: 'Sneakers', icon: <PiSneakerMoveDuotone /> },
                      { name: 'Sandals', icon: <GiSandal /> },
                      { name: 'Boots', icon: <GiBoots /> },
                      { name: 'Heels', icon: <GiHighHeel /> },
                    ].map((item, idx) => (
                      <li key={idx} className="list-none flex items-center relative">
                        <Link to="/" className="link w-full">
                          <div className="w-full flex items-center relative px-2 py-1 text-black">
                            {item.name}
                            <span
                              style={{
                                position: 'absolute',
                                top: '10px',
                                right: '15px',
                                width: '20px',
                              }}
                            >
                              {item.icon}
                            </span>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </ul>
          </li>
          {/* Electronics Category - moved below Fashion */}
          <li className="list-none flex flex-col relative">
            <Button
              onClick={() => setIsElectronicsOpen((open) => !open)}
              sx={{
                width: '100%',
                textAlign: 'left',
                color: 'black',
                justifyContent: 'flex-start',
                padding: '3px',
                fontSize: '20px',
                position: 'relative'
              }}
              endIcon={
                isElectronicsOpen
                  ? <FaAngleDoubleDown className="absolute top-[10px] right-[15px] cursor-pointer" />
                  : <FaAngleDoubleLeft className="absolute top-[10px] right-[15px] cursor-pointer" />
              }
            >
              Electronics
            </Button>
            <ul
              className={`submenu transition-max-height duration-300 overflow-hidden bg-white pl-3`}
              style={{
                maxHeight: isElectronicsOpen ? '500px' : '0',
                paddingTop: isElectronicsOpen ? '10px' : '0',
                marginBottom: 0,
              }}
            >
              <li className="list-none flex flex-col relative w-full">
                <div className="w-full relative">
                  <Button
                    onClick={() => setIsPhonesOpen((open) => !open)}
                    sx={{
                      width: '100%',
                      textAlign: 'left',
                      color: 'black',
                      justifyContent: 'flex-start',
                      padding: '3px',
                      fontSize: '18px',
                      position: 'relative'
                    }}
                    endIcon={
                      isPhonesOpen
                        ? <FaChevronDown className="absolute top-[10px] right-[15px] cursor-pointer" />
                        : <FaChevronLeft className="absolute top-[10px] right-[15px] cursor-pointer" />
                    }
                  >
                    Phones
                  </Button>
                  <ul
                    className={`inner_submenu transition-max-height duration-300 overflow-hidden bg-white pl-3`}
                    style={{
                      maxHeight: isPhonesOpen ? '500px' : '0',
                      paddingTop: isPhonesOpen ? '10px' : '0',
                      marginBottom: 0,
                    }}
                  >
                    <li className="list-none flex items-center relative">
                      <Link to="/" className="link w-full">
                        <div className="w-full flex items-center relative px-2 py-1 text-black">
                          iPhone
                        </div>
                      </Link>
                    </li>
                    <li className="list-none flex items-center relative">
                      <Link to="/" className="link w-full">
                        <div className="w-full flex items-center relative px-2 py-1 text-black">
                          Samsung
                        </div>
                      </Link>
                    </li>
                  </ul>
                </div>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </Box>
  );

  return (
    <Drawer open={props.isOpenCatPanel} onClose={() => props.openCategoryPanel(false)}>
      {DrawerList}
    </Drawer>
  );
};

export default CategoryPanel;
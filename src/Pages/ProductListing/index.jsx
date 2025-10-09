import React from 'react'
import { Sidebar } from '../../component/Sidebar';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link'; // Đổi tên import này

export const ProductListing = () => {
  return (
    <section className='py-5'>
      <div className='container'>
        <Breadcrumbs aria-label="breadcrumb">
          <Link underline="hover" color="inherit" href="/" className='link transition'>
            Home
          </Link>
          <Link
            underline="hover"
            color="inherit"
            href="/"
            className='link transition text-black'
          >
            Fashion
          </Link>
        </Breadcrumbs>
      </div>
      <div className="container flex gap-3">
        <div className="sidebarWrapper w-[20%] h-full bg-white">
          <Sidebar />
        </div>
      </div>
    </section>
  )
}
export default ProductListing
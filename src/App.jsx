import React from 'react';
import './App.css';
import Header from './component/header';
import Footer from "./component/Footer";
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import ProductListing from './Pages/ProductListing'
function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" exact={true} element={<Home/>} />
        <Route path={'/ProductListing'} exact={true}  element={<ProductListing/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;

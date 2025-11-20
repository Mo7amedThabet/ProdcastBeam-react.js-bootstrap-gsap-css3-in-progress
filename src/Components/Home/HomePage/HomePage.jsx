import React from 'react'
import style from './HomePage.module.css'
import img1 from './images/cover (6).png'
import img2 from './images/cover (7).png'
import img3 from './images/cover (8).png'
import img4 from './images/cover (9).png'
import img5 from './images/cover (10).png'
import img6 from './images/Hero Shape Swirl.png'
import img7 from './images/1 (2).png'



export default function HomePage() {
  return <>
  <div className={style.HomePage}>
    {/* welcome section */}
   
<div className="container-fluid ">
  <div className="row align-items-center text-center text-md-start">

    {/* Left Image */}
    <div className="col-12 col-md-4 mt-0">
      <img
        src={img6}
        alt=""
        className="img-fluid w-75 w-md-100 mx-auto d-block"
      />
    </div>

    {/* Text Area */}
    <div className="col-12 col-md-4 mt-4 text-center">
      <h1>Your Daily</h1>
      <h1 style={{ color: '#CD4631' }}>Prodcast</h1>

      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
        <br /> Temporibus, consequatur.
      </p>

      <button className={`${style.subscribe} rounded rounded-5`}>
        Subscribe
      </button>
    </div>

    {/* Right Image */}
    <div className="col-12 col-md-4 mt-3">
      <img
        src={img7}
        alt=""
        className="img-fluid w-75 w-md-100 mx-auto d-block"
      />
    </div>

  </div>
</div>


{/* insert cards */}
<div className="container text-center">
  <div className="row align-items-start m-0 p-0">
    
    <div className="col-6 col-sm-4 col-md-3 col-lg mb-2 ">
      <img src={img1} alt="" className={ ` img-fluid w-100 rounded rounded-4 ${ style.sec1_images}`} />
    </div>

    <div className="col-6 col-sm-4 col-md-3 col-lg mb-2">
      <img src={img4} alt="" className={ ` img-fluid w-100 rounded rounded-4 ${ style.sec1_images}`} />
    </div>

    <div className="col-6 col-sm-4 col-md-3 col-lg mb-2">
      <img src={img2} alt="" className={ ` img-fluid w-100 rounded rounded-4 ${ style.sec1_images}`} />
    </div>

    <div className="col-6 col-sm-4 col-md-3 col-lg mb-2">
      <img src={img3} alt="" className={ ` img-fluid w-100 rounded rounded-4 ${ style.sec1_images}`} />
    </div>

    <div className="col-6 col-sm-4 col-md-3 col-lg mb-2 ">
      <img src={img5} alt="" className={ ` img-fluid w-100 rounded rounded-4 ${ style.sec1_images}`} />
    </div>

  </div>
</div>



{/* supported by */}
<div className={`${style.container} container mt-2 `}>
  <div className="row align-items-start">
    <hr />
    <div className="col">
      <p>Supported by: </p>
    </div>
    <div className="col ">

      <p><i className={`bi bi-spotify ${style.spotify} `} /> spotify</p> 
      


    </div>
    <div className="col">
      <p><i className={`bi bi-google ${style.google} `} /> Google</p> 
    </div>
    <div className="col">
       <p><i className={`bi bi-youtube ${style.google} `} /> Youtube</p> 
    </div>
    <hr />
  </div>
</div>















  </div>
  
  
  </>
}
//  style={{backgroundColor: '#9A616D'}}
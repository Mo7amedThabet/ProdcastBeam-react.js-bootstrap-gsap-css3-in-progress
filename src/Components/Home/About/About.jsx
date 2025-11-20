import React from 'react'
import style from './About.module.css'
import img1 from './images/Illustration 01.png'
import img2 from './images/Illustration 02.png'
import img3 from './images/avatar.png'
import img4 from './images/Star 4.png'
import img5 from './images/Vector 4.png'

export default function About() {
  return <>

  <div className={style.About}> 


{/* Heading */}
    <h1 className={ style.head}>Talk. Listen. Get inspired <br />
by every minute of it.</h1>

{/* container 1 */}

<div className="container text-center mt-5">
  <div className="row align-items-start">

    {/* Column 1 */}
    <div className="col-12 col-md-6 mb-4">
      <img 
        src={img1} 
        alt="" 
        className="img-fluid w-50 w-md-100 mx-auto d-block"
      />
      <p className="mt-3">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum pariatur maiores ab architecto quaerat. Totam?
      </p>
    </div>

    {/* Column 2 */}
    <div className="col-12 col-md-6 mb-4">
      <img 
        src={img2} 
        alt="" 
        className="img-fluid w-50 w-md-100 mx-auto d-block"
      />
      <p className="mt-3">
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni reiciendis facilis quidem at, adipisci rem?
      </p>
    </div>

  </div>
</div>


{/* container 2 */}
<div className={style.master}>

<div className={`container ${style.container2}`}>
  <h1>“</h1>
  <p>
    One of the best daily podcasts that covers every topic on Spotify.
  </p>

  <div className={style.john}>
    <img src={img3} alt="John Smith" />
    <p>John Smith,</p>
    <p>
      <i className="bi bi-spotify"></i> spotify
    </p>
  </div>

</div>

{/* create the shapes  */}
{/* right shape */}
  <div className={style.rightShape}>
    <img src={img5} alt="" />

  </div>
  {/* left shape */}
  <div className={style.leftShape}>
 <img src={img4} alt="" />
  </div>



</div>
{/* end of container */}





  </div>
  </>
}




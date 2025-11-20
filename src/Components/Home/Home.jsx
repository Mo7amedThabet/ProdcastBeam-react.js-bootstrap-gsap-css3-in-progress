import React from 'react'
import style from './Home.module.css'
import HomePage from './HomePage/HomePage'
import About from './About/About'
import img1 from './images/Vector 29.png'
import Usage from './Usage/Usage'



export default function Home() {
  return <div>
  {/* <div className={style.all}> */}

        {/* first section this will be home page */}


<div >
<HomePage/>
</div>

<div className={`text-center ${style.vector}` }>
<img src={img1} alt="" />
</div>



<div className={style.abs}>
<About/>
</div>



<div className={`text-center ${style.vector}` }>
<img src={img1} alt=""  className=''/>
</div>

<div className={style.abs}>
<Usage/>
</div>












  </div>
}

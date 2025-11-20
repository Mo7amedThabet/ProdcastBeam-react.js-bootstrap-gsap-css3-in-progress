// Usage.jsx
import React from 'react';
import TextPressure from './TextPressure';
import style from './Usage.module.css'
import Slider from './Slider/Slider';
import user1 from './avatar.png'
import user2 from './avatar2.png'
import user3 from './avatar3.png'




const testimonials = [
  {
    text: "Wide Audience Reach – Broadcast allows messages to reach a large number of people simultaneously..",
    name: "Luna Lovegood",
    platform: "Spotify",
    image: user1
  },
  {
    text: "Real-Time Communication – Information is delivered instantly to all receivers at the same time..",
    name: "Emily Blunt",
    platform: "Google Podcast",
    image: user2
  },
  {
    text: "One-to-Many Transmission – A single source can transmit content to multiple recipients..",
    name: "Mia Winters",
    platform: "Apple Podcast",
    image: user3
  },
  {
    text: "Media Types – Broadcast can include radio, TV, and online streaming.",
    name: "Luna Lovegood",
    platform: "Spotify",
    image: user1
  },
  {
    text: "Public Information Sharing – Useful for announcements, news, and emergency alerts..",
    name: "Emily Blunt",
    platform: "Apple Podcast",
    image: user2
  },
];


export default function Usage() {
  return <>
   <div className={style.all}>
    {/* text pressure */}
   
<div className="container mb-5" style={{ marginTop: '50px' }}>
      <div className="row">
        <div className="col">
          <div style={{ height: '300px', width: '100%' }}>
            <TextPressure
              text="MOHAMED-THABET!"
              flex={true}
              alpha={false}
              stroke={false}
              width={true}
              weight={true}
              italic={true}
              textColor="#CD4631"
              strokeColor="#ff0000"
              minFontSize={36}
              scale={true} // لو عايزة النص يملأ الكونتينر
            />
          </div>
        </div>
      </div>
       
    </div>



{/* slider */}

  <div className={style.wrapper}>
      <Slider items={testimonials} />
    </div>


   </div>






    

   


</>

}

import React, { useState } from "react";
import style from "./Slider.module.css";

export default function Slider({ items }) {
  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % items.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  return (
   
    <div className={`mt-5 ${style.sliderWrapper}`}>
      <button className={style.arrow} onClick={prevSlide}>⟵</button>

      <div className={style.sliderContainer}>
        {items.map((card, i) => (
          <div
            key={i}
            className={`${style.slide} ${i === index ? style.active : ""}`}
          >
            <div className={style.card}>
              <div className={style.quote}>❝</div>

              <p className={style.text}>{card.text}</p>

              <div className={style.person}>
                <img src={card.image} alt="user" />
                <div>
                  <h4 className={style.personName}>{card.name}</h4>
                  <span className={style.platform}>{card.platform}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className={style.arrow} onClick={nextSlide}>⟶</button>
      
    </div>
    
    

    
  );
}

import React, { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import "./App.css";

const animals = [
  { name: "dog", img: "https://upload.wikimedia.org/wikipedia/commons/6/6e/Golde33443.jpg", desc: "الكلب من أوفى الحيوانات." },
  { name: "cat", img: "https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg", desc: "القطة من أشهر الحيوانات الأليفة." },
  { name: "lion", img: "https://media.istockphoto.com/id/2185687376/photo/lions-roar-in-nature.webp?b=1&s=612x612&w=0&k=20&c=tHLuNHWgpSLzLjKzvxdehUm2iOOrkE4noDDy8Q2Ghjo=", desc: "الأسد ملك الغابة." },
  { name: "elephant", img: "https://cdn.pixabay.com/photo/2013/05/29/22/25/elephant-114543_1280.jpg", desc: "الفيل أضخم الحيوانات البرية." }
];

export default function App() {
  useEffect(() => console.log("App mounted"), []);

  return (
    <div className="page">
      <h1 className="title">animals </h1>

      <div className="slider-wrap">
        <Swiper
          modules={[Navigation]}
          navigation
          spaceBetween={20}
          slidesPerView={1}
        >
          {animals.map((a, i) => (
            <SwiperSlide key={i}>
              <div className="slide-content">
                <img src={a.img} alt={a.name} className="animal-img" />
                <div className="meta">
                  <h2>{a.name}</h2>
                  <p>{a.desc}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
import React from "react";
import Slider from "react-slick";

// import gambar lokal
import ava01 from "../../../assets/images/ava-1.jpeg";
import ava02 from "../../../assets/images/ava-2.jpeg";
import ava03 from "../../../assets/images/ava-3.jpeg";
import ava04 from "../../../assets/images/ava-4.jpeg";
import "../../../styles/slider.css";
const testimonials = [
  {
    id: 1,
    name: "Park Jongseong",
    text: "Best pizza in town! 🍕 Rasanya selalu fresh dan bikin nagih, never disappoint.",
    img: ava01,
  },
  {
    id: 2,
    name: "Jisoo",
    text: "Super fast delivery 🚀, pesen baru bentar udah nyampe. Love the service!",
    img: ava02,
  },
  {
    id: 3,
    name: "Zhou Yiran",
    text: "Suka banget vibes dine-in nya. Cozy banget + makanannya tasty abis ✨",
    img: ava03,
  },
  {
    id: 4,
    name: "Ningning",
    text: "Roti di sini juara sih 🍞 Soft, warm, and always delicious. Bikin betah balik lagi.",
    img: ava04,
  },
];


const TestimonialSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
    <Slider {...settings}>
      {testimonials.map((t) => (
        <div key={t.id} className="testimonial__item p-4 text-center">
          <p className="mb-3">“{t.text}”</p>
          <div className="d-flex align-items-center justify-content-center gap-3">
            <img
              src={t.img}
              alt={t.name}
              className="rounded-circle"
              style={{ width: "50px", height: "50px", objectFit: "cover" }}
            />
            <h6 className="mb-0">{t.name}</h6>
          </div>
        </div>
      ))}
    </Slider>
  );
};

export default TestimonialSlider;

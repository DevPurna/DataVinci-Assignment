import React, { useState, useRef, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import leftArrow from "../assets/leftArrow.png";
import rightArrow from "../assets/rightArrow.png";

const ImageGallery = ({ images = [] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sliderRef = useRef(null);

  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.slickGoTo(currentIndex);
    }
  }, [currentIndex]);

  const settings = {
    dots: false,
    arrows: true,
    infinite: true,
    speed: 300,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    afterChange: (index) => setCurrentIndex(index),
  };

  return (
    <div className="space-y-4 max-w-[600px] mx-auto sm:max-h-[200px] md:max-h-[300px] lg:max-h-[400px]">
      <Slider ref={sliderRef} {...settings}>
        {images.map((src, i) => (
          <div
            key={i}
            className="relative h-[250px] sm:h-[280px] md:h-[300px] lg:h-[500px]"
          >
            <img
              src={src}
              alt={`Product image ${i + 1}`}
              className="w-full h-full object-contain mx-auto rounded-2xl"
            />
          </div>
        ))}
      </Slider>

      {/* Thumbnails */}
      <div className="hidden lg:flex flex-wrap mt-2 w-full max-w-[800px] mx-auto">
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`w-1/2 p-1 rounded ${
              i === currentIndex
                ? "ring-2 ring-[#d98a4a]"
                : "border border-transparent hover:border-gray-300"
            }`}
          >
            <img
              src={src}
              alt={`Thumbnail ${i + 1}`}
              className="w-full h-[150px] object-cover rounded"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

const NextArrow = ({ onClick }) => (
  <div
    className="absolute top-1/2 right-2 -translate-y-1/2 z-20 cursor-pointer text-black text-2xl"
    onClick={onClick}
  >
    <img src={rightArrow} alt="Next" />
  </div>
);

const PrevArrow = ({ onClick }) => (
  <div
    className="absolute top-1/2 left-2 -translate-y-1/2 z-20 cursor-pointer text-black text-2xl"
    onClick={onClick}
  >
    <img src={leftArrow} alt="Previous" />
  </div>
);

export default ImageGallery;

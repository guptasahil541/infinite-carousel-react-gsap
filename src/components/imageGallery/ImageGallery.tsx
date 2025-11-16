import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const images = [
  "/image1.jpg",
  "/image2.jpg",
  "/image3.jpg",
  "/image4.jpg",
  "/image5.jpg",
];

export const ImageGallery = () => {
  const carouselRef1 = useRef<HTMLDivElement>(null);
  const carouselRef2 = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      carouselRef1.current,
      {
        xPercent: 0,
      },
      {
        xPercent: -100,
        duration: 10,
        repeat: -1,
        ease: "none",
      }
    );

    gsap.fromTo(
      carouselRef2.current,
      {
        xPercent: 0,
      },
      {
        xPercent: -100,
        duration: 10,
        repeat: -1,
        ease: "none",
      }
    );
  });

  return (
    <div className="outer_container">
      <div ref={carouselRef1} className="inner_container">
        {images.map((image, index) => {
          return <img src={image} key={index} className="carousel_image" />;
        })}
      </div>
      <div ref={carouselRef2} className="inner_container" aria-hidden>
        {images.map((image, index) => {
          return <img src={image} key={index} className="carousel_image" />;
        })}
      </div>
    </div>
  );
};

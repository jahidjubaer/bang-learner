import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Link } from "react-router";

const HeroSlider = () => {
  const slides = [
    {
      id: 1,
      title: "Learn New Skills",
      subtitle: "Connect with local experts and expand your knowledge",
      image:
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
      bgColor: "from-blue-600 to-purple-600",
    },
    {
      id: 2,
      title: "Share Your Expertise",
      subtitle: "Teach others and earn while sharing your talents",
      image:
        "https://images.unsplash.com/photo-1758611971095-87f590f8c4ed?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1332",
      bgColor: "from-green-600 to-teal-600",
    },
    {
      id: 3,
      title: "Build Your Community",
      subtitle: "Trade skills and grow together with neighbors",
      image:
        "https://images.unsplash.com/photo-1632910121591-29e2484c0259?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1331",
      bgColor: "from-cyan-500 to-blue-500",
    },
  ];

  return (
    <div className="mb-12">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop={true}
        spaceBetween={30}
        slidesPerView={1}
        className="h-[400px] md:h-[500px] lg:h-[600px]"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className={`relative bg-linear-to-r ${slide.bgColor} h-full`}>
              <img
                className="absolute inset-0 opacity-30 w-full h-full object-cover"
                src={slide.image}
                alt={slide.title}
                loading="lazy"
              />

              <div className="relative container mx-auto px-4 h-full flex items-center justify-center">
                <div className="text-center text-white max-w-3xl">
                  <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-4 animate__animated animate__fadeInDown">
                    {slide.title}
                  </h1>
                  <p className="text-lg md:text-xl lg:text-2xl mb-8 md:mb-10 lg:mb-12 animate__animated animate__fadeInUp">
                    {slide.subtitle}
                  </p>
                  <Link to="/skills">
                    <button className="btn btn-secondary btn-lg rounded-full px-8 lg:px-12 animate__animated animate__fadeInUp animate__delay-1s">
                      Get Started
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;

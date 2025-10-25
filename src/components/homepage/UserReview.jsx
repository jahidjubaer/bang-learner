import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import "swiper/css";
import "swiper/css/pagination";
import { useEffect, useState } from "react";

const UserReview = () => {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    // Load data
    fetch("/client.json")
      .then((res) => res.json())
      .then((data) => setTestimonials(data))
      .catch((error) => console.error("Error loading testimonials:", error));
  }, []);

  return (
    <section className="bg-linear-to-r from-primary to-teal-600 py-8 md:py-12 lg:py-16">
      <div className="w-11/12 lg:w-10/12 max-w-7xl mx-auto px-2 sm:px-4">
        {/* heading section */}
        <div className="text-center mb-8 md:mb-10 lg:mb-12" data-aos="fade-up">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 md:mb-4 text-white">
            What Our Users Say
          </h2>
          <p className="text-white/90 text-sm sm:text-base max-w-xs sm:max-w-md md:max-w-2xl mx-auto px-4">
            Don't just take our word for it. Here's what our community members
            have to say about their SkillSwap experience.
          </p>
        </div>

        {/* Slider */}
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          pagination={{ 
            clickable: true,
            dynamicBullets: true 
          }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          breakpoints={{
            640: { 
              slidesPerView: 1,
              spaceBetween: 20 
            },
            768: { 
              slidesPerView: 2,
              spaceBetween: 25 
            },
            1024: { 
              slidesPerView: 3,
              spaceBetween: 30 
            },
          }}
          className="pb-10 md:pb-12"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <div
                className="bg-white rounded-lg p-4 sm:p-5 md:p-6 shadow-xl h-full flex flex-col"
                data-aos="fade-up"
              >
                
                <FaQuoteLeft className="text-2xl sm:text-3xl text-primary mb-3 md:mb-4" />
                
              
                <p className="text-gray-700 text-sm sm:text-base mb-4 md:mb-6 italic  line-clamp-4">
                  {testimonial.text}
                </p>
                
                {/* User Info */}
                <div className="flex items-center gap-3 md:gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full object-cover "
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-base sm:text-lg truncate">
                      {testimonial.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 truncate">
                      {testimonial.role}
                    </p>
                    <div className="flex gap-1 mt-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <FaStar key={i} className="text-yellow-500 text-xs sm:text-sm" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default UserReview;
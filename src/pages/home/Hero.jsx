import React from 'react'
import { useFetchAllHeroesQuery } from '../../redux/features/heroes/heroesApi';
import heroimg1 from "../../assets/background1.png"
import heroimg2 from "../../assets/background2.png"
import heroimg3 from "../../assets/background3.png"
import heroimg4 from "../../assets/background4.png"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/swiper-bundle.css'; 

// Fallback static images
const fallbackCards = [
  { id: 1, image: heroimg1, title: 'Hero 1' },
  { id: 2, image: heroimg2, title: 'Hero 2' },
  { id: 3, image: heroimg3, title: 'Hero 3' },
  { id: 4, image: heroimg4, title: 'Hero 4' },
];

const Hero = () => {
  const { data: heroes = [], isLoading, error } = useFetchAllHeroesQuery({ isActive: true });

  // Use backend heroes if available, otherwise fallback to static images
  const activeHeroes = heroes.sort((a, b) => a.order - b.order);
  
  // Create slides from backend heroes or use fallback
  let slides = [];
  
  if (activeHeroes.length > 0) {
    // Use backend heroes - each hero can have multiple images
    activeHeroes.forEach((hero) => {
      hero.images.forEach((image, index) => {
        slides.push({
          id: `${hero._id}-${index}`,
          image: image,
          title: hero.title,
          subtitle: hero.subtitle,
          description: hero.description,
        });
      });
    });
  } else {
    // Use fallback static images
    slides = fallbackCards;
  }

  return (
    <section className='section__container'>
      <Swiper 
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={30}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        navigation={true}
        className="hero__swiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className='hero__card relative'>
              <img src={slide.image} alt={slide.title} className='w-full h-auto' />
              
              {/* Content Overlay for backend heroes */}
              {slide.subtitle || slide.description ? (
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                  <div className="text-center text-white px-4 max-w-4xl">
                    <h1 className="text-3xl md:text-5xl font-bold mb-4">
                      {slide.title}
                    </h1>
                    {slide.subtitle && (
                      <h2 className="text-xl md:text-2xl mb-4 font-light">
                        {slide.subtitle}
                      </h2>
                    )}
                    {slide.description && (
                      <p className="text-lg md:text-xl max-w-2xl mx-auto mb-6">
                        {slide.description}
                      </p>
                    )}
                  </div>
                </div>
              ) : null}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Hero;
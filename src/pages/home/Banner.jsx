import { Link } from 'react-router-dom';
import { useFetchAllBannersQuery } from '../../redux/features/banners/bannersApi';
import videoSrc from "./../../assets/HIMTAJ.mp4"; // Fallback video

const Banner = () => {
  const { data: banners = [], isLoading, error } = useFetchAllBannersQuery({ isActive: true });

  // Use backend banners if available, otherwise fallback to static video
  const activeBanners = banners.sort((a, b) => a.order - b.order);
  const currentBanner = activeBanners.length > 0 ? activeBanners[0] : null;

  return (
    <div className="relative overflow-hidden lg:min-h-[650px] min-h-[270px] rounded-b-lg grid grid-cols-1 lg:grid-cols-2 gap-8 items-center section__container">
      {/* Video Background - Use backend video or fallback */}
      <video
        src={currentBanner?.videoUrl || videoSrc}
        autoPlay
        loop
        muted
        className="absolute inset-0 lg:w-full lg:h-full h-[22rem] object-cover -z-10"
      />

      {/* Content Overlay */}
      {currentBanner && (
        <div className="relative z-10 text-white p-8">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            {currentBanner.title}
          </h1>
          {currentBanner.description && (
            <p className="text-lg md:text-xl mb-6 max-w-2xl">
              {currentBanner.description}
            </p>
          )}
          <Link
            to="/shop"
            className="bg-primary text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary/90 transition-colors inline-block"
          >
            Shop Now
          </Link>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent -z-0"></div>
    </div>
  );
};

export default Banner;

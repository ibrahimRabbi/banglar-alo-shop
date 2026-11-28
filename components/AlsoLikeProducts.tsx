
'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

import ProductCard from '@/components/ProductCard';
import { useGetAllProductQuery } from '@/redux/features/products/productApi';
import type { Category } from '@/types';

interface AlsoLikeProductsProps {
  currentProductId?: string;
  category?: Category;
  demography: string;
  limit?: number;
}

const AlsoLikeProducts: React.FC<AlsoLikeProductsProps> = ({
  currentProductId,
  category,
  demography,
  limit = 12,
}) => {
  const { data, isLoading, isError } = useGetAllProductQuery({
    demography,
    limit: 20,
  });

  const recommended = (data?.data ?? [])
    .filter((product: any) => {
      return (
        product._id !== currentProductId &&
        (!category || product.category === category)
      );
    })
    .slice(0, limit);

  if (isLoading) {
    return null;
  }

  if (isError || recommended.length === 0) {
    return null;
  }

  return (
    <div className="w-[92%] sm:w-[88%] md:w-[85%] lg:w-[95%] mx-auto py-12 sm:py-16 lg:py-20">

      {/* Header */}
      <div className="text-center mb-8 sm:mb-10 lg:mb-12">
        <p className="text-[10px] sm:text-xs uppercase tracking-[0.4em] text-zinc-400 font-light mb-2 sm:mb-3">
          Recommendations
        </p>

        <h2 className="text-xl sm:text-2xl lg:text-3xl font-light uppercase tracking-[0.15em] sm:tracking-[0.2em] text-zinc-800">
          You May Also Like
        </h2>

        <div className="flex items-center justify-center gap-2 mt-4 sm:mt-5">
          <div className="w-8 h-px bg-zinc-200" />
          <div className="w-2 h-px bg-zinc-400" />
          <div className="w-8 h-px bg-zinc-200" />
        </div>
      </div>

      {/* Products Slider */}
      <Swiper
        spaceBetween={8}
        slidesPerView={2}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        breakpoints={{
          480: {
            slidesPerView: 2,
            spaceBetween: 10,
          },
          640: {
            slidesPerView: 3,
            spaceBetween: 12,
          },
          1024: {
            slidesPerView: 4,
            spaceBetween: 14,
          },
          1280: {
            slidesPerView: 5,
            spaceBetween: 16,
          },
        }}
        modules={[Autoplay]}
      >
        {recommended.map((item: any) => (
          <SwiperSlide key={item._id}>
            <ProductCard data={item} compactHeight={true} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default AlsoLikeProducts;

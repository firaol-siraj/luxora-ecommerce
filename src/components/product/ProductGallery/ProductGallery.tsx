import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Thumbs } from 'swiper/modules'
import type { Swiper as SwiperType } from 'swiper'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/thumbs'
import { cn } from '@/lib/cn'

interface ProductGalleryProps {
  images: string[]
  title: string
}

export function ProductGallery({ images, title }: ProductGalleryProps) {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null)

  const galleryImages = images.length > 0 ? images : ['/placeholder.png']

  return (
    <div className="space-y-3">
      <Swiper
        modules={[Navigation, Pagination, Thumbs]}
        navigation
        pagination={{ clickable: true }}
        thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
        className="overflow-hidden rounded-lg border border-border"
      >
        {galleryImages.map((image, i) => (
          <SwiperSlide key={i}>
            <div className="aspect-square bg-surface-elevated">
              <img
                src={image}
                alt={`${title} - image ${i + 1}`}
                className="h-full w-full object-contain p-4"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {galleryImages.length > 1 && (
        <Swiper
          modules={[Thumbs]}
          onSwiper={setThumbsSwiper}
          slidesPerView={4}
          spaceBetween={8}
          watchSlidesProgress
          className="thumbs-swiper"
        >
          {galleryImages.map((image, i) => (
            <SwiperSlide key={i}>
              <button
                type="button"
                className={cn(
                  'aspect-square overflow-hidden rounded-md border border-border bg-surface-elevated',
                )}
              >
                <img
                  src={image}
                  alt=""
                  className="h-full w-full object-contain p-1"
                />
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </div>
  )
}

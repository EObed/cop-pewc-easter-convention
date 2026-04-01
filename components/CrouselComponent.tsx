"use client";

import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import img0 from "@/public/convention10.jpg.jpeg";
import img1 from "@/public/convention1.jpg.jpeg";
import img2 from "@/public/convention2.jpg.jpeg";
import img3 from "@/public/convention3.jpg.jpeg";
import img4 from "@/public/convention4.jpg.jpeg";
import img5 from "@/public/convention5.jpg.jpeg";
import img6 from "@/public/convention6.jpg.jpeg";
import img7 from "@/public/convention7.jpg.jpeg";
import img8 from "@/public/convention8.jpg.jpeg";
import img9 from "@/public/convention9.jpg.jpeg";
import img11 from "@/public/convention11.jpg.jpeg";
import img12 from "@/public/convention12.jpg.jpeg";
import img13 from "@/public/convention13.jpg.jpeg";
import img14 from "@/public/convention14.jpg.jpeg";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

export default function HeroCarousel() {
  const images = [img0, img1, img2, img3, img4, img5, img6, img7, img8, img9, img11, img12, img13, img14];

  return (
    <div className="relative h-72 md:h-96 overflow-hidden">
      <Carousel
        opts={{
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 3000, // 3 seconds
            stopOnInteraction: false,
          }),
        ]}
        className="w-full h-full"
      >
        <CarouselContent>
          {images.map((image, index) => (
            <CarouselItem key={index}>
              <div className="relative h-72 md:h-96 w-full">
                <Image
                  src={image}
                  alt={`Slide ${index}`}
                  fill
                  className="object-cover opacity-50"
                  priority={index === 0}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
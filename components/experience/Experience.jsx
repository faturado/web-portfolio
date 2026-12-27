import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { experienceInfo } from "@/app/personal-info/experience";
import Image from "next/image";

const Experience = () => {
  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:py-24 lg:grid-cols-2">
      {/* Left side - Content */}
      <div className="rounded-xl border border-white/15 bg-neutral-950/90 p-5 sm:p-7">
        {/* Title */}
        <h2 id="experience-title" className="text-4xl md:text-5xl font-bold text-white mb-6">
          {experienceInfo.title}
          <span className="bg-red-500 h-2 w-16 block mt-2"></span>
        </h2>

        <h3 className="mb-4 text-xl font-semibold text-white">{experienceInfo.role}</h3>
        <ul className="mb-8 list-disc space-y-3 pl-5 text-lg leading-relaxed text-gray-300">
          {experienceInfo.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        {/* Key Skills */}
        <div className="mb-8">
          <h3 className="text-2xl font-semibold text-white mb-4">Key Skills</h3>
          <div className="flex flex-wrap gap-3">
            {experienceInfo.keySkills.map((skill, index) => (
              <span
                key={index}
                className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-red-600 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Right side - Portrait Images Carousel */}
      <div className="flex min-w-0 items-center justify-center px-4 sm:px-10">
        <Carousel aria-label="Internship photos" className="w-full min-w-0 max-w-md">
          <CarouselContent>
            {experienceInfo.images.map((image) => (
              <CarouselItem key={image.id}>
                <div className="p-4">
                  <div className="bg-gray-800 rounded-lg p-4 shadow-lg border border-gray-700">
                    <div className="relative w-full aspect-[4/5] max-h-[500px] mb-4 rounded-lg overflow-hidden">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 520px) calc(100vw - 7rem), 360px"
                      />
                    </div>
                    <p className="text-gray-300 text-center text-sm leading-relaxed">
                      {image.alt}
                    </p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="-left-4 size-10 border-gray-600 bg-neutral-950 text-white hover:bg-red-700 hover:text-white sm:-left-10" />
          <CarouselNext className="-right-4 size-10 border-gray-600 bg-neutral-950 text-white hover:bg-red-700 hover:text-white sm:-right-10" />
        </Carousel>
      </div>
    </section>
  );
};

export default Experience;

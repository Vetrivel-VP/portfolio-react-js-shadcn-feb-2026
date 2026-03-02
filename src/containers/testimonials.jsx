import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const Testimonials = () => {
  return (
    <section
      id="testimonial"
      className="w-full h-auto md:h-screen pt-24 container mx-auto px-6 relative space-y-12"
    >
      <h2 className="text-xl md:text-2xl text-center font-serif italic text-neutral-800">
        what our clients say!
      </h2>

      <div className="w-full p-4 grid grid-cols-1 md:grid-cols-2">
        <div className="relative p-6 flex flex-col items-start justify-start gap-8 md:border-r md:border-gray-200">
          <p className="text-6xl italic absolute top-4 right-4">"</p>
          <p className="max-w-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque
            velit, nesciunt dolorem officia excepturi maxime enim repellat
            eveniet corporis ipsa minima voluptate, doloribus quis asperiores ad
            neque sit harum repudiandae.
          </p>

          <div className="flex items-start gap-2">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>

            <div className="-space-y-1">
              <h2 className="text-sm font-semibold to-neutral-700">
                Daniel Reed
              </h2>
              <p className="text-xs text-neutral-500">Founder of NovaLabs</p>
            </div>
          </div>
        </div>

        <div></div>
        <div className="md:border-r md:border-gray-200"></div>

        <div className="relative p-6 flex flex-col items-start justify-start gap-8">
          <p className="text-6xl italic absolute top-4 right-4">"</p>
          <p className="max-w-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque
            velit, nesciunt dolorem officia excepturi maxime enim repellat
            eveniet corporis ipsa minima voluptate, doloribus quis asperiores ad
            neque sit harum repudiandae.
          </p>

          <div className="flex items-start gap-2">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>

            <div className="-space-y-1">
              <h2 className="text-sm font-semibold to-neutral-700">
                Daniel Reed
              </h2>
              <p className="text-xs text-neutral-500">Founder of NovaLabs</p>
            </div>
          </div>
        </div>

        <div className="relative p-6 flex flex-col items-start justify-start gap-8 md:border-r md:border-gray-200">
          <p className="text-6xl italic absolute top-4 right-4">"</p>
          <p className="max-w-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque
            velit, nesciunt dolorem officia excepturi maxime enim repellat
            eveniet corporis ipsa minima voluptate, doloribus quis asperiores ad
            neque sit harum repudiandae.
          </p>

          <div className="flex items-start gap-2">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>

            <div className="-space-y-1">
              <h2 className="text-sm font-semibold to-neutral-700">
                Daniel Reed
              </h2>
              <p className="text-xs text-neutral-500">Founder of NovaLabs</p>
            </div>
          </div>
        </div>

        <div></div>
        <div className="md:border-r md:border-gray-200"></div>

        <div className="relative p-6 flex flex-col items-start justify-start gap-8">
          <p className="text-6xl italic absolute top-4 right-4">"</p>
          <p className="max-w-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque
            velit, nesciunt dolorem officia excepturi maxime enim repellat
            eveniet corporis ipsa minima voluptate, doloribus quis asperiores ad
            neque sit harum repudiandae.
          </p>

          <div className="flex items-start gap-2">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>

            <div className="-space-y-1">
              <h2 className="text-sm font-semibold to-neutral-700">
                Daniel Reed
              </h2>
              <p className="text-xs text-neutral-500">Founder of NovaLabs</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

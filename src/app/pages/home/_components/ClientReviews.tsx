/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import {
  IoIosArrowDropleftCircle,
  IoIosArrowDroprightCircle,
} from "react-icons/io";
import ClientCard from "./ClientCard";
import { memo } from "react";
import { nanoid } from "nanoid";

const clients = [
  {
    id:"teLFgzXblR0WuGwe21WMjJ1nVGNdph55IQEnGpBWkW4=",
    name: "James Pattinson",
    star: 3,
    review: `"Lobortis leo pretium facilisis amet nisl at nec. Scelerisque risus tortor donec ipsum consequat semper consequat adipiscing ultrices."`,
    picture: "/images/men1.png",
  },
  {
    id:"Kxr8l0acFCXo0Y1jXUdq0xXytsmDZV20q+kTdYxMeKA=",
    name: "Greg Stuart",
    star: 5,
    review: `"Vestibulum, cum nam non amet consectetur morbi aenean condimentum eget. Ultricies integer nunc neque accumsan laoreet. Viverra nibh ultrices."`,
    picture: "/images/men2.png",
  },
  {
    id:"/cLYf1C/nYX5P3+SZqDoPJZeKPsIS/OYVEGs43wNxiU=",
    name: "Trevor Mitchell",
    star: 5,
    review: `“Ut tristique viverra sed porttitor senectus. A facilisis metus pretium ut habitant lorem. Velit vel bibendum eget aliquet sem nec, id sed. Tincidunt.”`,
    picture: "/images/men3.png",
  },
];

const ClientReview = () => {
  return (
    <div className="mt-16 mb-20 md:mb-24 bg-[var(--color-bg-subtle)] font-[family-name:var(--font-open-sans)] py-12 md:py-16">
      <div className="flex flex-col items-center justify-center px-4">
        <div className="text-center flex flex-col justify-center items-center max-w-2xl">
          <p className="text-[var(--color-primary)] text-sm uppercase tracking-widest font-semibold">
            Testimonials
          </p>
          <h2 className="text-[var(--color-text-heading)] font-bold text-2xl sm:text-3xl md:text-4xl mt-2">
            What our clients say about us
          </h2>
        </div>
        <div className="flex flex-row items-center justify-center gap-4 mt-10 md:mt-12">
          <div className="hidden xl:flex flex-col items-center justify-center">
            <button type="button" className="p-1 rounded-full text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]" aria-label="Previous testimonial">
              <IoIosArrowDropleftCircle size={40} />
            </button>
          </div>
          <div className="flex flex-col gap-6 lg:flex-row items-center justify-center">
            {clients.map((client) => (
              <ClientCard
                key={client.id}
                name={client.name}
                star={client.star}
                review={client.review}
                picture={client.picture}
              />
            ))}
          </div>
          <div className="hidden xl:flex flex-col items-center justify-center">
            <button type="button" className="p-1 rounded-full text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 transition focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]" aria-label="Next testimonial">
              <IoIosArrowDroprightCircle size={40} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(ClientReview);

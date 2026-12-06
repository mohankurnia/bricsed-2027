"use client"

import { useState } from "react"
import Image from "next/image"

const SIDE_EVENTS = [
    {
        id: "networking-dinner",
        number: "01",
        title: "Networking Dinner",
        paragraphs: [
            "As an exclusive side event, the Networking Dinner provides an informal gathering space specifically designed to connect academics, researchers, practitioners, and policymakers in a warm and welcoming atmosphere. The dinner will be held on January 30, 2027 (Day 1 of the Conference) and is optional. Participants interested in attending may register with the organizing committee.",
        ],
        images: {
            top: {
                src: "/images/side-events/networking-1.jpg",
                alt: "Networking Dinner Gathering",
            },
            bottom: {
                src: "/images/side-events/networking-2.jpg",
                alt: "Fine Dining Table Setup",
            },
        },
    },
    {
        id: "bromo-tour",
        number: "02",
        title: "Bromo Tour",
        paragraphs: [
            "As the closing event of the conference, the Bromo Tour is presented as a side event for participants to experience East Java's iconic natural charm and a refreshing escape into nature. The Bromo area boasts breathtaking landscapes, including a vast sea of sand, rolling hills, a volcanic crater, and a stunning sunrise panorama set against the backdrop of Mount Bromo, Mount Batok, and the peak of Mount Semeru.",
            "The tour lasts approximately 12 hours, running from midnight until noon the following day to catch the sunrise. It seamlessly blends outdoor recreation, the rich local culture of the Tenggerese community, and an unforgettable experience. Participants interested in joining the tour may register with the organizing committee.",
        ],
        images: {
            top: {
                src: "/images/side-events/bromo-1.jpg",
                alt: "Mount Bromo Sunrise Panorama",
            },
            bottom: {
                src: "/images/side-events/bromo-2.jpg",
                alt: "Bromo Tengger Semeru Sea of Sand",
            },
        },
    },
]

export function SideEventsSection() {
    const [activeIndex, setActiveIndex] = useState(0)

    return (
        <section
            id="side-events"
            className="w-full relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-24 scroll-mt-12 text-white bg-[linear-gradient(180deg,#023FFC_0%,#01269E_55%,#01112B_100%)]"
        >
            <div className="relative flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-14">
                {/* Edge-to-Edge Left Collage (Crossfades based on active accordion) */}
                <div
                    data-aos="fade-right"
                    className="w-full max-w-xl lg:max-w-none lg:w-[43%] xl:w-[42%] relative pb-24 sm:pb-32 lg:pb-36 shrink-0"
                >
                    {/* Top Image */}
                    <div className="relative w-[92%] aspect-[16/10] overflow-hidden rounded-tr-[64px] sm:rounded-tr-[96px] lg:rounded-tr-[120px] shadow-xl bg-bricsed-navy/40">
                        {SIDE_EVENTS.map((event, idx) => (
                            <Image
                                key={event.id + "-top"}
                                src={event.images.top.src}
                                alt={event.images.top.alt}
                                fill
                                className={`object-cover transition-opacity duration-500 ${
                                    activeIndex === idx ? "opacity-100" : "opacity-0 pointer-events-none"
                                }`}
                            />
                        ))}
                    </div>

                    {/* Bottom Overlapping Image */}
                    <div className="absolute bottom-0 left-0 w-[68%] aspect-[16/10] overflow-hidden rounded-tr-[56px] sm:rounded-tr-[88px] lg:rounded-tr-[110px] shadow-2xl bg-bricsed-navy/60">
                        {SIDE_EVENTS.map((event, idx) => (
                            <Image
                                key={event.id + "-bottom"}
                                src={event.images.bottom.src}
                                alt={event.images.bottom.alt}
                                fill
                                className={`object-cover transition-opacity duration-500 ${
                                    activeIndex === idx ? "opacity-100" : "opacity-0 pointer-events-none"
                                }`}
                            />
                        ))}
                    </div>
                </div>

                {/* Right Content: Accordion */}
                <div className="w-full lg:w-[57%] xl:w-[58%] px-4 sm:px-6 md:px-10 lg:pl-2 lg:pr-12 xl:pr-24 flex flex-col gap-6 md:gap-8">
                    <h2
                        data-aos="fade-up"
                        className="font-primary italic font-semibold text-white text-2xl sm:text-3xl md:text-4xl leading-tight"
                    >
                        Side Events
                    </h2>

                    <div className="flex flex-col divide-y divide-white/20">
                        {SIDE_EVENTS.map((event, idx) => {
                            const isOpen = activeIndex === idx

                            return (
                                <div
                                    key={event.id}
                                    data-aos="fade-up"
                                    data-aos-delay={idx * 100}
                                    className="py-5 first:pt-0 last:pb-0"
                                >
                                    <button
                                        type="button"
                                        onClick={() => setActiveIndex(idx)}
                                        aria-expanded={isOpen}
                                        className="w-full flex items-center justify-between gap-4 text-left group cursor-pointer"
                                    >
                                        <div className="flex items-start gap-2.5">
                                            <span
                                                className={`font-primary italic font-semibold text-xs sm:text-sm mt-1.5 transition-opacity ${
                                                    isOpen ? "text-white" : "text-white/60 group-hover:text-white/90"
                                                }`}
                                            >
                                                {event.number}
                                            </span>
                                            <h3
                                                className={`font-primary italic font-semibold text-3xl sm:text-4xl md:text-[42px] leading-none transition-colors ${
                                                    isOpen ? "text-white" : "text-white/70 group-hover:text-white"
                                                }`}
                                            >
                                                {event.title}
                                            </h3>
                                        </div>

                                        {/* Chevron Indicator */}
                                        <span
                                            className={`shrink-0 size-8 rounded-full border border-white/30 flex items-center justify-center transition-transform duration-300 ${
                                                isOpen ? "rotate-180 bg-white/15 border-white/60" : "group-hover:border-white/60"
                                            }`}
                                        >
                                            <svg
                                                className="size-4 text-white"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                                strokeWidth={2}
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </span>
                                    </button>

                                    {/* Smooth Accordion Body */}
                                    <div
                                        className={`grid transition-all duration-300 ease-in-out ${
                                            isOpen ? "grid-rows-[1fr] opacity-100 mt-3.5" : "grid-rows-[0fr] opacity-0 mt-0"
                                        }`}
                                    >
                                        <div className="overflow-hidden">
                                            <div className="pl-6 sm:pl-7 flex flex-col gap-3.5 text-[14px] sm:text-[15px] md:text-[16px] text-white/90 text-justify leading-6">
                                                {event.paragraphs.map((paragraph, pIdx) => (
                                                    <p key={pIdx}>{paragraph}</p>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </section>
    )
}
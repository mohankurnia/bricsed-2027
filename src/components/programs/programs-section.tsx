import { CallForPapersCard } from "@/components/programs/call-for-papers-card"
import { InternationalConferenceCard } from "@/components/programs/international-conference-card"

export function ProgramsSection() {
    return (
        <section
            id="programs"
            className="w-full bg-[linear-gradient(180deg,#01112B_0%,#012596_35%,rgba(2,63,252,0.55)_68%,#f6f6f6_96%)] py-12 md:py-24 scroll-mt-12"
        >
            <div className="container px-4 md:px-5 flex flex-col gap-8 md:gap-16 mx-auto">
                <h2
                    data-aos="fade-up"
                    className="font-primary text-center font-semibold text-5xl md:text-6xl lg:text-7xl xl:text-8xl italic text-white leading-normal"
                >
                    Programs
                </h2>

                <div className="mx-auto flex flex-col items-stretch md:flex-row gap-5 md:gap-7 lg:gap-10">
                    <InternationalConferenceCard />

                    <CallForPapersCard />
                </div>
            </div>
        </section>
    )
}
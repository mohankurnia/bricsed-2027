import Image from "next/image"

export function AboutSection() {
    return (
        <section
            id="about"
            className="w-full relative overflow-hidden bg-[#f6f6f6] py-12 md:py-20 scroll-mt-12 space-y-20 md:space-y-28"
        >
            {/* Watermark Background */}
            {/* <div className="pointer-events-none absolute size-180 left-1/2 top-1/6 hidden -translate-x-1/2 -translate-y-1/2 opacity-[0.07] md:block">
                <Image
                    src="/logos/bricsed-mark.png"
                    alt=""
                    width={2000}
                    height={2000}
                    className="h-auto w-full"
                />
            </div> */}

            {/* 1. About BRICSED 2027 */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-10 lg:px-12 relative flex items-center justify-between flex-col md:flex-row gap-8 lg:gap-12">
                <div className="flex flex-col text-center md:text-left shrink-0">
                    <h2
                        data-aos="fade-right"
                        className="font-primary italic font-medium leading-none text-gradient-blue text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl pr-2"
                    >
                        About
                    </h2>

                    <p
                        data-aos="fade-right"
                        data-aos-delay="100"
                        className="font-primary italic font-medium leading-none text-[#11990A] text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
                    >
                        BRICSED 2027
                    </p>
                </div>

                <div className="max-w-2xl">
                    <div className="flex flex-col gap-5">
                        <p
                            data-aos="fade-up"
                            data-aos-delay="200"
                            className="text-[14px] sm:text-[15px] md:text-[16px] text-bricsed-navy text-justify leading-6 indent-8"
                        >
                            The 1st Brawijaya International Conference on Sustainability, Energy, and Development (BRICSED) 2027 is an international scientific conference and student paper competition held by the International Relations Study Program of Universitas Brawijaya and supported by Japan Foundation Jakarta. With the main theme of “Energy, Equity, and Earth: People at the Heart of Sustainable Futures”, the event focuses on expanding academic dialogue and global collaboration on the topics of energy, sustainability, and development. The conference addresses the need for stronger academic networks and research-based collaboration among Indonesian and Japanese universities, while also engaging experts from Southeast Asia and Japan to provide global perspectives.
                        </p>
                        <p
                            data-aos="fade-up"
                            data-aos-delay="300"
                            className="text-[14px] sm:text-[15px] md:text-[16px] text-bricsed-navy text-justify leading-6 indent-8"
                        >
                            Through research presentations and academic discussions, BRICSED 2027 seeks to explore pressing challenges and evidence-based solutions for a more sustainable and inclusive future, especially from{" "}
                            <b>International Relations, Politics, Economics, Business, and other Social Sciences and Humanities fields.</b>
                        </p>
                    </div>
                </div>
            </div>

            {/* 2. About The International Relations (IR) Study Program, Universitas Brawijaya */}
            <div className="relative mb-20 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12">
                {/* Edge-to-Edge Left Collage */}
                <div
                    data-aos="fade-right"
                    className="w-full lg:w-[44%] xl:w-[42%] relative pb-12 sm:pb-16 lg:pb-28 mb-6 lg:mb-0 shrink-0 pr-6 lg:pr-0"
                >
                    {/* Main Image */}
                    <div className="relative w-[90%] aspect-[10/7] overflow-hidden rounded-tr-[64px] sm:rounded-tr-[96px] lg:rounded-tr-[120px] shadow-md">
                        <Image
                            src="/images/about/hi-ub-1.jpg"
                            alt="International Relations Study Program Auditorium Event"
                            fill
                            className="object-cover"
                        />
                    </div>
                    {/* Overlapping Image */}
                    <div className="absolute bottom-[-8%] lg:bottom-[-12%] left-[33%] w-[63%] aspect-[10/7] rounded-tl-[56px] sm:rounded-tl-[88px] lg:rounded-tl-[120px] overflow-hidden shadow-xl">
                        <Image
                            src="/images/about/hi-ub-2.jpg"
                            alt="Department of International Relations FISIP Universitas Brawijaya"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>

                {/* Text Content (Right, Aligned to max-w-7xl Edge) */}
                <div className="w-full lg:w-[56%] xl:w-[57%] px-4 sm:px-6 md:px-10 lg:pl-2 lg:pr-[max(3rem,calc((100vw-80rem)/2+3rem))] flex flex-col gap-4">
                    <div data-aos="fade-up">
                        <h3 className="inline-block pr-2 font-primary italic font-medium leading-none text-gradient-blue text-2xl sm:text-3xl md:text-4xl">
                            About
                        </h3>
                        <p className="font-primary italic font-medium leading-none text-[#11990A] text-2xl sm:text-3xl md:text-4xl">
                            The International Relations (IR)
                            <br className="hidden sm:inline" /> Study Program, Universitas Brawijaya
                        </p>
                    </div>

                    <div className="flex flex-col gap-3.5 text-[14px] sm:text-[15px] md:text-[16px] text-bricsed-navy text-justify leading-6">
                        <p data-aos="fade-up" data-aos-delay="100">
                            The International Relations (IR) Study Program at Universitas Brawijaya was established on July 6, 2007. Under the Faculty of Social and Political Sciences (FISIP) as part of the Department of Politics, Government, and International Relations (PPHI), the UB IR Study Program is committed to delivering high-quality, innovative, and adaptive education responsive to the dynamics of international relations at global, regional, and national levels.
                        </p>
                        <p data-aos="fade-up" data-aos-delay="200">
                            Academic activities are supported by faculty members advancing the field of International Relations through the implementation of the Three Pillars of Higher Education (Tri Dharma Perguruan Tinggi). Knowledge development is organized into five clusters:{" "}
                            <b className="font-bold box-decoration-clone text-gray-800 bg-gradient-to-r from-[#11990A]/80 to-[#11990A]/40">
                                International Security, International Trade Economics, International Development Economics, Diplomacy and Foreign Policy, and Transnationalism.
                            </b>{" "}
                            Leveraging these academic strengths, the International Relations Study Program at Universitas Brawijaya strives to produce critical-thinking, globally-minded graduates capable of making meaningful contributions to addressing contemporary international issues and challenges.
                        </p>
                    </div>
                </div>
            </div>

            {/* 3. About Malang */}
            <div className="relative flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12">
                {/* Text Content (Left on Desktop, Second on Mobile) */}
                <div className="w-full lg:w-[56%] xl:w-[57%] order-2 lg:order-1 px-4 sm:px-6 md:px-10 lg:pr-2 lg:pl-[max(3rem,calc((100vw-80rem)/2+3rem))] flex flex-col gap-4">
                    <h3
                        data-aos="fade-up"
                        className="inline-block pr-2 font-primary italic font-medium leading-none text-2xl sm:text-3xl md:text-4xl"
                    >
                        <span className="inline-block pr-1 text-gradient-blue">About</span>{" "}
                        <span className="text-[#11990A]">Malang</span>
                    </h3>

                    <div className="flex flex-col gap-3.5 text-[14px] sm:text-[15px] md:text-[16px] text-bricsed-navy text-justify leading-6">
                        <p data-aos="fade-up" data-aos-delay="100">
                            Malang is one of the major cities in East Java and is widely known as the &quot;City of Education.&quot; Home to numerous national and international-standard schools and universities, the city hosts tens of thousands of students, academics, and researchers. Beyond its reputation as an educational hub, Malang is also renowned for its diverse tourist attractions that draw visitors from across the archipelago and around the world.
                        </p>
                        <p data-aos="fade-up" data-aos-delay="200">
                            The geography of Greater Malang (Malang Raya) encompasses a rich landscape ranging from mountainous regions and urban centers to coastal areas. Key tourist destinations in the region include Kayutangan Heritage (a colonial heritage site), Malang Town Square (Alun-Alun Malang), the Ijen Boulevard area (designed by Dutch architect Thomas Karsten), the Colorful Village (Kampung Warna-Warni), the 13th-century Singosari Temple, Batu Town Square (Alun-Alun Batu), Jatim Park, Transportation Museum, Balekambang Beach, and the Bromo-Tengger-Semeru mountain range.
                        </p>
                        <p data-aos="fade-up" data-aos-delay="300">
                            In addition to its natural and architectural landmarks, Malang boasts distinct traditional cultural expressions, including the Malang Mask Dance (Tari Topeng Malang), Beskalan, Bedayan, Grebeg Wiratama, Bantengan, and Jaran Kepang. The city is easily accessible via several major transit hubs, including Malang Train Station, Abdul Rachman Saleh Airport, Juanda International Airport, and Arjosari Bus Terminal.
                        </p>
                    </div>
                </div>

                {/* Edge-to-Edge Right Collage (Right on Desktop, First on Mobile) */}
                <div
                    data-aos="fade-left"
                    className="w-full lg:w-[44%] xl:w-[42%] order-1 lg:order-2 relative pb-20 sm:pb-24 lg:pb-32 lg:mt-8 shrink-0 pl-6 lg:pl-0"
                >
                    {/* Main Image */}
                    <div className="relative ml-auto w-[80%] aspect-[4/3] rounded-tl-[64px] sm:rounded-tl-[96px] lg:rounded-tl-[120px] overflow-hidden shadow-md">
                        <Image
                            src="/images/about/malang-1.jpg"
                            alt="Malang City Hall (Balai Kota Malang)"
                            fill
                            className="object-cover"
                        />
                    </div>
                    {/* Overlapping Image */}
                    <div className="absolute left-[4%] bottom-0 w-[64%] rounded-tr-[56px] sm:rounded-tr-[88px] lg:rounded-tr-[120px] aspect-[16/10] overflow-hidden shadow-xl">
                        <Image
                            src="/images/about/malang-2.jpg"
                            alt="Kayutangan Heritage Church Malang"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
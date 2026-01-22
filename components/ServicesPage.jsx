"use client";

import { BsArrowDownRight } from "react-icons/bs";
import Link from "next/link";
import { motion } from "framer-motion";

const services = [
    {
        num: '01',
        title: 'Logo Design',
        description: 'Custom gaming logos, vector art, and mascot designs. Creating memorable brand identities with bold typography and dynamic character compositions.',
        href: '',
    },
    {
        num: '02',
        title: 'Stream Overlays',
        description: 'Professional Twitch and YouTube overlays with dynamic UI elements, including animated alerts, starting screens, and cohesive social panels for streaming.',
        href: '',
    },
    {
        num: '03',
        title: 'Emote Design',
        description: 'Static and animated Twitch emotes featuring expressive character designs. Smooth looping animations that enhance chat interaction and viewer engagement.',
        href: '',
    },
    {
        num: '04',
        title: 'Character Art',
        description: 'Original character illustrations and concept art. Diverse styles from anime-inspired to fantasy art with detailed backgrounds and atmospheric lighting.',
        href: '',
    },
    {
        num: '05',
        title: 'Banner Design',
        description: 'Eye-catching gaming and streaming banners with vibrant character art, dynamic typography, and professional compositions for social media platforms.',
        href: '',
    },
    {
        num: '06',
        title: 'Motion Graphics',
        description: 'Animated overlays and motion design for professional broadcasting. Creating synchronized elements and interactive alert systems with Adobe After Effects.',
        href: '',
    },
];

const ServicesPage = () => {
    return (
        <section className="min-h-[80vh] flex flex-col justify-center py-12 xl:py-0">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{
                        opacity: 1,
                        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
                    }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-[60px]"
                >
                    {services.map((service, index) => {
                        return (
                            <div
                                key={index}
                                className="flex-1 flex flex-col justify-center gap-6 group"
                            >
                                {/* top */}
                                <div className="w-full flex justify-between items-center">
                                    <div className="text-5xl font-extrabold text-outline text-transparent group-hover:text-outline-hover transition-all duration-500">
                                        {service.num}
                                    </div>
                                    <Link href={service.href} target="_blank" className="w-[50px] h-[60px] rounded-full bg-white group-hover:bg-accent transition-all duration-500 flex justify-center items-center group-hover:-rotate-45">
                                        <BsArrowDownRight className="text-primary text-3xl" />
                                    </Link>
                                </div>
                                {/* title */}
                                <h2 className="text-[42px] font-bold leading-none text-white group-hover:text-accent transition-all duration-500">{service.title}</h2>
                                {/* description */}
                                <p className="text-white/60">{service.description}</p>
                                {/* border */}
                                <div className="border-b border-white/20 w-full"></div>
                            </div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
};

export default ServicesPage;

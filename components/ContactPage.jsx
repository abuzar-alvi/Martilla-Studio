"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { useForm, ValidationError } from '@formspree/react';
import { motion } from "framer-motion";


const ContactPage = () => {
    const [state, handleSubmit] = useForm(process.env.NEXT_PUBLIC_FORMSPREE_KEY || "mgoyrjno");
    if (state.succeeded) {
        return <p className="h-[80vh] flex justify-center items-center text-4xl text-center">Message sent successfully!</p>;
    }
    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{
                opacity: 1,
                transition: { delay: 2.4, duration: 0.4, ease: "easeIn" }
            }}
            className="py-6"
        >
            <div className="container mx-auto">
                <div className="flex flex-col gap-[60px]">
                    {/* form */}
                    <div className="w-full">
                        <form
                            className="flex flex-col gap-6 p-6 md:p-8 lg:p-10 bg-white/10 rounded-2xl w-full"
                            onSubmit={handleSubmit}
                        >
                            <h3 className="text-4xl font-semibold text-accent">Let's work together</h3>
                            <p className="text-white/60">
                                Ready to turn ideas into reality? Let's connect and create something amazing together!
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input type="firstname" name="Firstname" placeholder="Firstname" />
                                <Input type="lastname" name="Lastname" placeholder="Lastname" />
                                <div className="grid gap-3">
                                    <Input type="email" name="Email" placeholder="Email address" />
                                    <ValidationError prefix="Email" field="email" errors={state.errors} className="ml-[18px]" />
                                </div>
                                <Input type="phone" name="Phone" placeholder="Phone number" />
                            </div>
                            <Select name="Service">
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select a service"></SelectValue>
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectLabel>Select a service</SelectLabel>
                                        <SelectItem value="logo design">Logo Design</SelectItem>
                                        <SelectItem value="stream overlays">Stream Overlays</SelectItem>
                                        <SelectItem value="emote design">Emote Design</SelectItem>
                                        <SelectItem value="character art">Character Art</SelectItem>
                                        <SelectItem value="banner design">Banner Design</SelectItem>
                                        <SelectItem value="motion graphics">Motion Graphics</SelectItem>
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                            <Textarea
                                className="h-[200px]"
                                placeholder="Type your message here."
                                name="message"
                            />
                            <Button size="md" className="md:max-w-40 uppercase" type="submit" disabled={state.submitting}>Send message</Button>
                        </form>
                    </div>
                </div>
            </div>
        </motion.section>
    );
};

export default ContactPage;

'use client'

import { MotionConfig } from "framer-motion";
import SectionHeader from "./SectionHeader";
import PhotoStack from "./about/PhotoStack";
import { aboutPhotos } from "../data/aboutPhotos";

export default function About() {
    return (
        // reducedMotion="user": with "reduce motion" on, the photo stack changes without flying.
        <MotionConfig reducedMotion="user">
            <section id="about" className="relative scroll-mt-20 py-10 md:py-20">
                <div className="mx-auto max-w-6xl px-6">
                    <SectionHeader number={1} label="About" title="About Me" />
                    {/* Photo stack on the left, text on the right (stacked on mobile) */}
                    <div className="grid items-start gap-12 md:grid-cols-[20rem_1fr] md:gap-16">
                        <PhotoStack photos={aboutPhotos} />
                        <div className="max-w-prose space-y-6 text-base leading-relaxed text-muted md:text-lg">
                            <p>
                                I studied Biomedical Engineering, and before I wrote code, I spent
                                five years teaching doctors and nurses how to use ophthalmic
                                diagnostic devices. I worked between the clinicians and the technical
                                teams. I explained the technology to one side and passed the feedback
                                to the other.
                            </p>
                            <p>
                                Over time, I realised I didn’t only want to explain the tools. I wanted
                                to build them. After I moved to the Netherlands, I joined HackYourFuture,
                                where I learned full-stack development by building things, from weekly
                                projects to a team graduation project.
                            </p>
                            <p>
                                Since then, I’ve kept building as a volunteer developer at Viable
                                Community, where I worked with a team on a real product. I also
                                completed the IncLUsion program at Leiden University, where I studied
                                machine learning and AI, and I built my own Python project while
                                learning the language. Next, I’d like to join a team as a junior
                                developer and keep building products that people enjoy using.
                            </p>
                            <p>
                                Besides coding, I hike, solve puzzles, watch independent films and get
                                lost in maps of places I haven’t visited (or that don’t exist). I’m
                                also learning Dutch.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}

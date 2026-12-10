export default function About() {
    return (
        <section id="about" className="relative scroll-mt-20 py-10 md:py-20">
            <div className="mx-auto max-w-6xl px-6">
                {/* Section label */}
                <p className="mb-4 text-sm font-bold tracking-widest text-accent text-center">
                    ABOUT
                </p>
                <h2 className="mb-8 text-3xl font-bold md:text-4xl text-center">
                    About Me
                </h2>
                <div className="grid gap-12 md:grid-cols-2 md:gap-16">
                    {/* Column 1 */}
                    <div 
                        className="
                            space-y-6 max-w-prose text-base leading-relaxed
                            text-muted md:text-lg md:border-l-2 
                            md:border-accent/30 md:pl-6
                        "
                    >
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
                    </div>
                    {/* Column 2 */}
                    <div className="space-y-6 max-w-prose text-base leading-relaxed text-muted md:text-lg">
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
                        <div className="pt-4 flex justify-center md:justify-start">
                            <a
                                href="/cv/Sertan_Erdogan_CV.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                    intro-cta-button inline-flex items-center 
                                    justify-center rounded-lg border
                                    px-6 py-3 text-sm font-medium
                                    transition hover:shadow-sm
                                "
                            >
                                View CV
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
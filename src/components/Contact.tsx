import ContactForm from "./ContactForm";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";

export default function Contact() {
    return (
        <section
            id="contact"
            className="relative scroll-mt-20 py-10 md:py-20"
        >
            {/* Same width as the other sections; the form uses the full width (Name + Email side by side) */}
            <div className="mx-auto max-w-6xl px-6">
                <SectionHeader
                    number={4}
                    label="Contact"
                    title="Get In Touch"
                    intro="Have a project in mind or just want to say hi? Feel free to reach out."
                />
                <Reveal>
                    <ContactForm />
                </Reveal>
            </div>
        </section>
    );
}

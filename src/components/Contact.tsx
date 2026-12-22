import ContactForm from "./ContactForm";
import SectionHeader from "./SectionHeader";

export default function Contact() {
    return (
        <section
            id="contact"
            className="relative scroll-mt-20 py-10 md:py-20"
        >
            {/* Same width as the other sections, so the header line matches; the form stays narrow */}
            <div className="mx-auto max-w-6xl px-6">
                <SectionHeader
                    number={4}
                    label="Contact"
                    title="Get In Touch"
                    intro="Have a project in mind or just want to say hi? Feel free to reach out."
                />
                <div className="max-w-3xl">
                    <ContactForm />
                </div>
            </div>
        </section>
    );
}

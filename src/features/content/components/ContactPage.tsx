import type { FormEvent } from "react";
import {
    ArrowRight,
    Clock3,
    Globe,
    AtSign,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    Send,
    PlayCircle,
} from "lucide-react";
import { usePageReveal } from "../../../shared/hooks/usePageReveal";
import { StyledSelect } from "../../../shared/components/StyledSelect";
export function ContactPage({ onSubmit }: { onSubmit: () => void }) {
    const pageRef = usePageReveal();
    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        event.currentTarget.reset();
        onSubmit();
    };
    return (
        <main ref={pageRef} className="public-page contact-page modern-public-page">
            <section className="page-hero contact-page-hero">
                <div className="page-shell">
                    <p className="eyebrow light">
                        <span /> Contact us
                    </p>
                    <h1>
                        Let’s stay
                        <br />
                        <em>connected.</em>
                    </h1>
                    <p>
                        Reach the committee, share a suggestion or ask how you can
                        participate.
                    </p>
                </div>
            </section>
            <section className="contact-layout page-shell">
                <div className="contact-information">
                    <p className="eyebrow">
                        <span /> Community office
                    </p>
                    <h2>We are here to help</h2>
                    <p>
                        For membership verification, events or community support, contact
                        the committee.
                    </p>
                    <div className="contact-cards">
                        <article>
                            <MapPin />
                            <span>
                                <small>Visit us</small>
                                <strong>
                                    Akota Community Hall area
                                    <br />
                                    Vadodara, Gujarat 390020
                                </strong>
                            </span>
                        </article>
                        <article>
                            <Phone />
                            <span>
                                <small>General enquiries</small>
                                <strong>+91 98765 00000</strong>
                            </span>
                        </article>
                        <article>
                            <Mail />
                            <span>
                                <small>Email</small>
                                <strong>connect@vadodaraahir.org</strong>
                            </span>
                        </article>
                        <article>
                            <Clock3 />
                            <span>
                                <small>Office hours</small>
                                <strong>Sunday, 10:00 AM – 1:00 PM</strong>
                            </span>
                        </article>
                    </div>
                    <div className="committee-contacts">
                        <h3>Committee contacts</h3>
                        <p>
                            <span>Membership desk</span>
                            <strong>membership@vadodaraahir.org</strong>
                        </p>
                        <p>
                            <span>Events team</span>
                            <strong>events@vadodaraahir.org</strong>
                        </p>
                    </div>
                    <div className="social-links">
                        <a href="#contact" aria-label="Facebook">
                            <Globe />
                        </a>
                        <a href="#contact" aria-label="Instagram">
                            <AtSign />
                        </a>
                        <a href="#contact" aria-label="YouTube">
                            <PlayCircle />
                        </a>
                        <a href="#contact" aria-label="WhatsApp">
                            <MessageCircle />
                        </a>
                    </div>
                </div>
                <form className="contact-form" onSubmit={submit}>
                    <p className="eyebrow">
                        <span /> Send a message
                    </p>
                    <h2>How can we help?</h2>
                    <div className="form-grid">
                        <label>
                            Full name
                            <input required placeholder="Your name" />
                        </label>
                        <label>
                            Email address
                            <input required type="email" placeholder="you@example.com" />
                        </label>
                        <label>
                            Phone number
                            <input type="tel" placeholder="+91" />
                        </label>
                        <label>
                            Enquiry type
                            <StyledSelect
                                defaultValue="General enquiry"
                                ariaLabel="Enquiry type"
                            >
                                <option>General enquiry</option>
                                <option>Membership</option>
                                <option>Events</option>
                                <option>Community support</option>
                            </StyledSelect>
                        </label>
                        <label className="form-span-2">
                            Message
                            <textarea required rows={5} placeholder="Write your message" />
                        </label>
                    </div>
                    <button className="button button-solid button-large" type="submit">
                        Send message <Send />
                    </button>
                    <small>
                        Your message will be routed to the appropriate committee member.
                    </small>
                </form>
            </section>
            <section className="map-placeholder">
                <div>
                    <MapPin />
                    <strong>Ahir Samaj Vadodara</strong>
                    <span>Configurable Google Maps location</span>
                    <a href="#contact">
                        Open map directions <ArrowRight />
                    </a>
                </div>
            </section>
        </main>
    );
}

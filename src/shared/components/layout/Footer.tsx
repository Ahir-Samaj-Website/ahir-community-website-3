import { AtSign, Globe, ShieldCheck, PlayCircle } from "lucide-react";
import { Logo } from "./Logo";
export function Footer() {
  return (
    <>
      <footer className="footer page-shell">
        <div>
          <Logo />
          <p className="footer-gujarati" lang="gu">
            જય દ્વારકાધીશ
          </p>
          <p>
            A welcoming digital home for Ahir Samaj families across Vadodara.
          </p>
          <div className="footer-social">
            <a href="#contact" aria-label="Website">
              <Globe />
            </a>
            <a href="#contact" aria-label="Email">
              <AtSign />
            </a>
            <a href="#contact" aria-label="Video channel">
              <PlayCircle />
            </a>
          </div>
        </div>
        <div>
          <strong>Explore</strong>
          <a href="#top">Home</a>
          <a href="#about">About us</a>
          <a href="#events">Events</a>
          <a href="#gallery">Gallery</a>
        </div>
        <div>
          <strong>Community</strong>
          <a href="#members">Member directory</a>
          <a href="#contact">Contact us</a>
          <a href="#about">Committee</a>
          <a href="/admin">Administrator access</a>
        </div>
        <div className="footer-note">
          <ShieldCheck />
          <p>
            Private member information is kept inside the secure member portal.
          </p>
        </div>
      </footer>
      <div className="copyright">
        © 2026 Vadodara Ahir Connect{" "}
        <span>Made for our Vadodara community, with care.</span>
      </div>
    </>
  );
}

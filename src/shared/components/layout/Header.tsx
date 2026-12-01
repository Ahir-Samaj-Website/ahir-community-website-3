import { useState } from "react";
import { Bell, Clock3, Menu, ShieldCheck, UserRound } from "lucide-react";
import type { MemberSession } from "../../../features/auth/types";
import { Logo } from "./Logo";
type Props = {
  session: MemberSession | null;
  activePage: string;
  onAccount: () => void;
  onPrivacy: () => void;
};
export function Header({ session, activePage, onAccount, onPrivacy }: Props) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const item = (page: string) => (activePage === page ? "active" : "");
  return (
    <header className="header">
      <Logo />
      <button
        className="menu-button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open navigation"
        aria-expanded={open}
      >
        <Menu />
      </button>
      <nav className={open ? "nav open" : "nav"} aria-label="Main navigation">
        <a className={item("home")} href="#top" onClick={close}>
          Home
        </a>
        <a className={item("about")} href="#about" onClick={close}>
          About
        </a>
        <a className={item("events")} href="#events" onClick={close}>
          Events
        </a>
        <a className={item("gallery")} href="#gallery" onClick={close}>
          Gallery
        </a>
        <a className={item("contact")} href="#contact" onClick={close}>
          Contact
        </a>
        <a className={item("members")} href="#members" onClick={close}>
          Member directory
        </a>
      </nav>
      <div className="header-actions">
        {session && (
          <button className="icon-button" aria-label="Notifications">
            <Bell size={19} />
          </button>
        )}
        {session?.role === "member" && (
          <button
            className="button button-outline privacy-header-button"
            onClick={onPrivacy}
          >
            <ShieldCheck size={17} /> Privacy
          </button>
        )}
        {session ? (
          <button
            className="button button-solid member-account-button"
            onClick={onAccount}
          >
            {session.role === "pending" ? (
              <Clock3 size={17} />
            ) : (
              <UserRound size={17} />
            )}{" "}
            {session.role === "pending"
              ? "Pending review"
              : session.name.split(" ")[0]}
          </button>
        ) : (
          <a className="button button-solid" href="#members">
            <UserRound size={17} /> Join the community
          </a>
        )}
      </div>
    </header>
  );
}

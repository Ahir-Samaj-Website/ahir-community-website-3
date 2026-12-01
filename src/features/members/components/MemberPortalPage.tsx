import {
  ArrowLeft,
  KeyRound,
  MapPin,
  Network,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
  Users,
} from "lucide-react";
import type { MemberAccessLevel } from "../../auth/types";
import { usePageReveal } from "../../../shared/hooks/usePageReveal";
import type { Member } from "../types";
import { MemberDirectoryGate } from "./MemberDirectoryGate";
import { MemberWorkspace, type MemberWorkspaceView } from "./MemberWorkspace";
type Props = {
  approved: boolean;
  status?: MemberAccessLevel;
  view: MemberWorkspaceView;
  onViewChange: (view: MemberWorkspaceView) => void;
  onOpenProfile: (member: Member) => void;
  onNotice: (message: string) => void;
  onLogin: () => void;
  onCreateProfile: () => void;
  onViewStatus: () => void;
};
const features = [
  {
    icon: Search,
    title: "Discover members",
    text: "Search by area, profession and native place.",
  },
  {
    icon: Network,
    title: "Connect your family",
    text: "Build a private family tree across generations.",
  },
  {
    icon: ShieldCheck,
    title: "Choose what you share",
    text: "Control visibility for every personal field.",
  },
  {
    icon: UserRound,
    title: "One profile per person",
    text: "Every relative can securely claim their profile.",
  },
];
export function MemberPortalPage(props: Props) {
  const pageRef = usePageReveal([props.approved, props.view]);
  return (
    <main
      ref={pageRef}
      className={`member-portal-page portal-v2 modern-member-portal${props.approved ? " member-portal-approved" : ""}`}
    >
      <section className="portal-hero-v2">
        <div className="page-shell">
          <a className="portal-back-v2" href="#top">
            <ArrowLeft />
            Back to public website
          </a>
          <div className="portal-hero-layout-v2">
            <div className="portal-hero-copy-v2">
              <span className="portal-pill-v2">
                <Sparkles />
                Private member community
              </span>
              <h1>
                People you know.
                <br />
                <em>Connections you trust.</em>
              </h1>
              <p>
                Find your community, strengthen family connections and stay
                close to home.
              </p>
            </div>
            <aside className="portal-services-v2">
              <div className="portal-services-title-v2">
                <span>
                  <KeyRound />
                </span>
                <div>
                  <small>Your private workspace</small>
                  <strong>Everything in one secure place</strong>
                </div>
              </div>
              <div className="portal-services-grid-v2">
                {features.map(({ icon: Icon, title, text }) => (
                  <article key={title}>
                    <Icon />
                    <div>
                      <strong>{title}</strong>
                      <p>{text}</p>
                    </div>
                  </article>
                ))}
              </div>
              <div className="portal-location-v2">
                <MapPin />
                <span>
                  <strong>Made for Vadodara</strong>
                  <small>
                    Local areas, families and community connections.
                  </small>
                </span>
              </div>
            </aside>
          </div>
        </div>
      </section>
      {props.approved ? (
        <MemberWorkspace
          view={props.view}
          onViewChange={props.onViewChange}
          onOpenProfile={props.onOpenProfile}
          onNotice={props.onNotice}
        />
      ) : (
        <MemberDirectoryGate
          status={props.status}
          onLogin={props.onLogin}
          onCreateProfile={props.onCreateProfile}
          onViewStatus={props.onViewStatus}
        />
      )}
      <section className="portal-assurance-v2">
        <div className="page-shell">
          <ShieldCheck />
          <div>
            <strong>Your privacy is part of the design.</strong>
            <p>
              Public visitors never receive directory records, contact details
              or family information.
            </p>
          </div>
          <span>
            <Users />
            Approved community members only
          </span>
        </div>
      </section>
    </main>
  );
}

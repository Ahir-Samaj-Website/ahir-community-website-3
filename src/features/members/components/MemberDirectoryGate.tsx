import {
  CheckCircle2,
  Clock3,
  KeyRound,
  LockKeyhole,
  Search,
  ShieldCheck,
  UserPlus,
  Users,
} from "lucide-react";
import type { MemberAccessLevel } from "../../auth/types";
type Props = {
  status?: MemberAccessLevel;
  onLogin: () => void;
  onCreateProfile: () => void;
  onViewStatus: () => void;
};
export function MemberDirectoryGate({
  status,
  onLogin,
  onCreateProfile,
  onViewStatus,
}: Props) {
  const pending = status === "pending";
  return (
    <section className="portal-entry-v2 page-shell" id="directory">
      <div className="portal-entry-card-v2">
        <aside className="portal-network-v2">
          <div className="portal-network-heading-v2">
            <span>
              <Users />
            </span>
            <div>
              <small>Vadodara member network</small>
              <strong>Community feels closer here.</strong>
            </div>
          </div>
          <div className="portal-avatar-scene-v2">
            <div className="portal-avatar-main-v2 brand-emblem-network">
              <img
                src="/images/ahir-samaj-vadodara-logo.png"
                alt="Ahir Samaj Vadodara logo"
              />
            </div>
            <span className="portal-avatar-v2 avatar-a">RA</span>
            <span className="portal-avatar-v2 avatar-b">NA</span>
            <span className="portal-avatar-v2 avatar-c">KA</span>
            <i className="portal-line-v2 line-a" />
            <i className="portal-line-v2 line-b" />
            <i className="portal-line-v2 line-c" />
          </div>
          <div className="portal-network-stats-v2">
            <span>
              <Search />
              <small>Search members</small>
              <strong>Across Vadodara</strong>
            </span>
            <span>
              <ShieldCheck />
              <small>Contact details</small>
              <strong>Privacy controlled</strong>
            </span>
          </div>
        </aside>
        <div className="portal-entry-copy-v2">
          <span className="portal-entry-icon-v2">
            {pending ? <Clock3 /> : <LockKeyhole />}
          </span>
          <p className="portal-entry-kicker-v2">
            {pending ? "Membership review" : "Secure member access"}
          </p>
          <h2>
            {pending
              ? "Your profile is under review."
              : "Welcome to your community workspace."}
          </h2>
          <p>
            {pending
              ? "A community administrator is checking your submitted profile. You can review your information and approval status at any time."
              : "Sign in with your Gmail account to search approved profiles, manage your family and update your privacy choices."}
          </p>
          <div className="portal-benefits-v2">
            <span>
              <CheckCircle2 />
              Admin-approved membership
            </span>
            <span>
              <CheckCircle2 />
              Field-level privacy controls
            </span>
            <span>
              <CheckCircle2 />
              Private family workspace
            </span>
          </div>
          {pending ? (
            <button className="portal-primary-v2" onClick={onViewStatus}>
              View approval status
            </button>
          ) : (
            <div className="portal-entry-actions-v2">
              <button className="portal-primary-v2" onClick={onLogin}>
                <KeyRound />
                Continue with Google
              </button>
              <button className="portal-secondary-v2" onClick={onCreateProfile}>
                <UserPlus />
                Create a new profile
              </button>
            </div>
          )}
          <p className="portal-login-note-v2">
            <LockKeyhole />
            Your account is protected and never appears in the public website.
          </p>
        </div>
      </div>
      <div className="portal-steps-v2">
        <span>
          <i>1</i>
          <strong>Sign in</strong>
          <small>Use your Gmail account</small>
        </span>
        <b />
        <span>
          <i>2</i>
          <strong>Get approved</strong>
          <small>Community verification</small>
        </span>
        <b />
        <span>
          <i>3</i>
          <strong>Connect</strong>
          <small>Directory and family tools</small>
        </span>
      </div>
    </section>
  );
}

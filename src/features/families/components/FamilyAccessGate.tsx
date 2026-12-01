import {
  ArrowRight,
  Clock3,
  LockKeyhole,
  Network,
  ShieldCheck,
} from "lucide-react";
import type { MemberAccessLevel } from "../../auth/types";

export function FamilyAccessGate({
  status,
  onAction,
}: {
  status?: MemberAccessLevel;
  onAction: () => void;
}) {
  const pending = status === "pending";
  return (
    <section className="family-section" id="family">
      <div className="page-shell family-access-layout">
        <div className="family-copy">
          <p className="eyebrow light">
            <span /> Private family connections
          </p>
          <h2>
            Every family has
            <br />
            <em>a story worth protecting.</em>
          </h2>
          <p>
            Family relationships are visible only to approved members and always
            follow each person’s privacy choices.
          </p>
          <ul>
            <li>
              <ShieldCheck /> Add and organize relatives directly
            </li>
            <li>
              <ShieldCheck /> Hide an entire family branch
            </li>
            <li>
              <ShieldCheck /> Administrators review disputed connections
            </li>
          </ul>
        </div>
        <div className="family-access-card">
          <span>{pending ? <Clock3 /> : <LockKeyhole />}</span>
          <Network className="family-access-network" />
          <p className="eyebrow">
            {pending ? "Membership pending" : "Approved members only"}
          </p>
          <h3>
            {pending
              ? "Family tools unlock after approval."
              : "Sign in to view family connections."}
          </h3>
          <p>No family member names or relationships are displayed publicly.</p>
          <button className="button button-solid" onClick={onAction}>
            {pending ? "View approval status" : "Member sign in"} <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}

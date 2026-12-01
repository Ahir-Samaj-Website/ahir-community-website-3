import {
  CalendarDays,
  CheckCircle2,
  Eye,
  EyeOff,
  Link2,
  MapPin,
  ShieldCheck,
  UserRound,
  Users,
} from "lucide-react";
import type {
  FamilyMember,
  FamilyRelationship,
  FamilyVisibility,
} from "../types";
import { StyledSelect } from "../../../shared/components/StyledSelect";

const visibilityOptions = [
  ["approved_members", "Community members"],
  ["private", "Only me"],
] as const;

type FamilyMemberDetailsProps = {
  member: FamilyMember;
  relationship?: FamilyRelationship;
  connectedTo?: FamilyMember;
  onVisibilityChange: (visibility: FamilyVisibility) => void;
  onAddRelative: () => void;
  onNotice: (message: string) => void;
};

export function FamilyMemberDetails({
  member,
  relationship,
  connectedTo,
  onVisibilityChange,
  onAddRelative,
  onNotice,
}: FamilyMemberDetailsProps) {
  const isPrivate = relationship?.visibility === "private";
  return (
    <aside
      className="family-inspector"
      aria-label={`${member.name} relationship details`}
    >
      <div className="family-inspector-topline">
        <span>Selected person</span>
        {relationship ? (
          <em className="family-link-status verified">
            <Users /> Family member
          </em>
        ) : (
          <em className="family-link-status verified">
            <CheckCircle2 /> Profile owner
          </em>
        )}
      </div>
      <div className="family-inspector-profile">
        <span style={{ background: member.color }}>{member.initials}</span>
        <div>
          <small>{member.relation}</small>
          <h3>{member.name}</h3>
          <p>
            {member.area ? `${member.area}, Vadodara` : "Location kept private"}
          </p>
        </div>
      </div>

      <section className="family-connection-card">
        <div className="family-inspector-section-title">
          <Link2 />
          <span>
            <strong>Relationship path</strong>
            <small>How this person connects to your family</small>
          </span>
        </div>
        {relationship && connectedTo ? (
          <div className="family-path">
            <span>{connectedTo.name}</span>
            <i>{relationship.relationship}</i>
            <span>{member.name}</span>
          </div>
        ) : (
          <div className="family-path owner">
            <span>
              <UserRound /> You are the family-tree owner
            </span>
          </div>
        )}
      </section>

      <div className="family-inspector-facts">
        <span>
          <CalendarDays />
          <small>Life</small>
          <strong>
            {member.birthYear || "Not shared"}
            {member.deathYear ? ` – ${member.deathYear}` : ""}
          </strong>
        </span>
        <span>
          <MapPin />
          <small>Area</small>
          <strong>{member.area || "Private"}</strong>
        </span>
        <span>
          <Users />
          <small>Generation</small>
          <strong>{member.generation + 1}</strong>
        </span>
      </div>

      {relationship && (
        <section className="family-visibility-card">
          <div className="family-inspector-section-title">
            {isPrivate ? <EyeOff /> : <Eye />}
            <span>
              <strong>Who can see this branch?</strong>
              <small>This setting applies to the selected connection.</small>
            </span>
          </div>
          <StyledSelect
            value={
              relationship.visibility === "connections"
                ? "approved_members"
                : relationship.visibility
            }
            onValueChange={(value) =>
              onVisibilityChange(value as FamilyVisibility)
            }
            ariaLabel="Branch visibility"
          >
            {visibilityOptions.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </StyledSelect>
          <div className="family-visibility-help">
            <ShieldCheck />{" "}
            {isPrivate
              ? "Only you can see this connection."
              : "All signed-in community members can see it."}
          </div>
        </section>
      )}

      <button className="family-primary-action" onClick={onAddRelative}>
        <Users /> Add a relative to {member.name.split(" ")[0]}
      </button>
      <div className="family-secondary-actions">
        <button
          onClick={() =>
            onNotice(
              `${member.name}’s relationship history is ready for review.`,
            )
          }
        >
          <ShieldCheck /> History
        </button>
      </div>
    </aside>
  );
}

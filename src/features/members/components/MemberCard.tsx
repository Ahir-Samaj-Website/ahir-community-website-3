import { ArrowRight, Check, Home, MapPin } from "lucide-react";
import type { Member } from "../types";

export function MemberCard({
  member,
  onOpen,
}: {
  member: Member;
  onOpen: () => void;
}) {
  return (
    <article className="member-card" onClick={onOpen}>
      <div className="member-top">
        <span className="member-avatar" style={{ background: member.color }}>
          {member.initials}
        </span>
        {member.verified && (
          <span className="verified-badge">
            <Check size={12} /> Verified
          </span>
        )}
      </div>
      <h3>{member.name}</h3>
      <p className="member-role">{member.role}</p>
      <div className="member-meta">
        <span>
          <MapPin size={15} /> {member.location}
        </span>
        <span>
          <Home size={15} /> Native: {member.nativePlace}
        </span>
      </div>
      <div className="tags">
        {member.interests.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <button className="profile-link">
        View profile <ArrowRight size={16} />
      </button>
    </article>
  );
}

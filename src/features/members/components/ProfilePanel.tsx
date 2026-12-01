import {
  Check,
  Droplets,
  Home,
  Mail,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import type { Member } from "../types";
export function ProfilePanel({ member }: { member: Member }) {
  return (
    <div className="profile-modal">
      <div className="profile-cover">
        <span
          className="member-avatar profile-avatar"
          style={{ background: member.color }}
        >
          {member.initials}
        </span>
      </div>
      <div className="profile-body">
        <span className="verified-badge">
          <Check size={12} /> Approved member
        </span>
        <h2>{member.name}</h2>
        <p className="member-role">{member.role}</p>
        <p className="profile-bio">{member.bio}</p>
        <div className="profile-details">
          <span>
            <MapPin />
            <small>Current location</small>
            <strong>{member.location}</strong>
          </span>
          <span>
            <Home />
            <small>Native place</small>
            <strong>{member.nativePlace}</strong>
          </span>
          <span>
            <Users />
            <small>Family</small>
            <strong>{member.family}</strong>
          </span>
          <span>
            <Droplets />
            <small>Blood group</small>
            <strong>{member.bloodGroup}</strong>
          </span>
          {member.phone && (
            <span>
              <Phone />
              <small>Phone</small>
              <strong>{member.phone}</strong>
            </span>
          )}
          {member.email && (
            <span>
              <Mail />
              <small>Email</small>
              <strong>{member.email}</strong>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

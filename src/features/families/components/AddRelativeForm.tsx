import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  MapPin,
  Network,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import type {
  AddRelativeInput,
  FamilyMember,
  FamilyVisibility,
} from "../types";
import { StyledSelect } from "../../../shared/components/StyledSelect";
const relationships = [
  "Father",
  "Mother",
  "Spouse",
  "Brother",
  "Sister",
  "Son",
  "Daughter",
  "Grandfather",
  "Grandmother",
  "Grandson",
  "Granddaughter",
  "Father-in-law",
  "Mother-in-law",
  "Uncle",
  "Aunt",
  "Cousin",
];
type Props = {
  members: FamilyMember[];
  selectedMemberId: string;
  onSubmit: (input: AddRelativeInput) => void;
};
export function AddRelativeForm({
  members,
  selectedMemberId,
  onSubmit,
}: Props) {
  const [visibility, setVisibility] =
    useState<FamilyVisibility>("approved_members");
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const d = new FormData(event.currentTarget);
    onSubmit({
      connectedToId: String(d.get("connectedToId")),
      fullName: String(d.get("fullName")),
      relationship: String(d.get("relationship")),
      dateOfBirth: String(d.get("dateOfBirth")),
      birthYear: String(d.get("dateOfBirth")).slice(0, 4),
      gender: String(d.get("gender")),
      bloodGroup: String(d.get("bloodGroup")),
      email: String(d.get("email")),
      phone: String(d.get("phone")),
      area: String(d.get("area")),
      currentCity: String(d.get("currentCity")),
      state: String(d.get("state")),
      country: String(d.get("country")),
      nativePlace: String(d.get("nativePlace")),
      profession: String(d.get("profession")),
      education: String(d.get("education")),
      maritalStatus: String(d.get("maritalStatus")),
      notes: String(d.get("notes")),
      visibility,
    });
  };
  return (
    <form
      className="modal-form family-relative-form expanded-relative-form"
      onSubmit={submit}
    >
      <div className="modal-icon">
        <Network />
      </div>
      <p className="eyebrow">
        <span /> Family connection
      </p>
      <h2>Add a relative</h2>
      <p>
        Add the relative directly to your family tree. They can sign in with
        their own Gmail later to manage their profile.
      </p>
      <div className="profile-form-section">
        <div className="profile-form-title">
          <Network />
          <span>
            <strong>Relationship</strong>
            <small>Choose where this person belongs</small>
          </span>
        </div>
        <div className="form-grid">
          <label>
            Connect to
            <StyledSelect name="connectedToId" defaultValue={selectedMemberId}>
              {members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.relation})
                </option>
              ))}
            </StyledSelect>
          </label>
          <label>
            Relationship
            <StyledSelect name="relationship" defaultValue="Father">
              {relationships.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </StyledSelect>
          </label>
        </div>
      </div>
      <div className="profile-form-section">
        <div className="profile-form-title">
          <UserRound />
          <span>
            <strong>Personal and contact</strong>
            <small>Contact details remain private by default</small>
          </span>
        </div>
        <div className="form-grid">
          <label>
            Full name
            <input
              name="fullName"
              required
              placeholder="Relative's full name"
            />
          </label>
          <label>
            Gender
            <StyledSelect name="gender" defaultValue="">
              <option value="">Select gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Prefer not to say</option>
            </StyledSelect>
          </label>
          <label>
            Date of birth
            <input name="dateOfBirth" type="date" />
          </label>
          <label>
            Blood group
            <StyledSelect name="bloodGroup" defaultValue="">
              <option value="">Select blood group</option>
              <option>A+</option>
              <option>A-</option>
              <option>B+</option>
              <option>B-</option>
              <option>AB+</option>
              <option>AB-</option>
              <option>O+</option>
              <option>O-</option>
            </StyledSelect>
          </label>
          <label>
            Marital status
            <StyledSelect name="maritalStatus" defaultValue="">
              <option value="">Select status</option>
              <option>Single</option>
              <option>Married</option>
              <option>Widowed</option>
              <option>Divorced</option>
            </StyledSelect>
          </label>
          <label>
            Email / Gmail
            <input name="email" type="email" placeholder="relative@gmail.com" />
          </label>
          <label>
            Phone number
            <input name="phone" type="tel" placeholder="+91" />
          </label>
        </div>
      </div>
      <div className="profile-form-section">
        <div className="profile-form-title">
          <MapPin />
          <span>
            <strong>Location</strong>
            <small>Current and native place</small>
          </span>
        </div>
        <div className="form-grid">
          <label>
            Current area
            <input name="area" placeholder="e.g. Gotri" />
          </label>
          <label>
            Current city
            <input name="currentCity" defaultValue="Vadodara" />
          </label>
          <label>
            State
            <input name="state" defaultValue="Gujarat" />
          </label>
          <label>
            Country
            <input name="country" defaultValue="India" />
          </label>
          <label className="form-span-2">
            Native village / place
            <input name="nativePlace" placeholder="Village or hometown" />
          </label>
        </div>
      </div>
      <div className="profile-form-section">
        <div className="profile-form-title">
          <BriefcaseBusiness />
          <span>
            <strong>Education and work</strong>
            <small>Optional profile details</small>
          </span>
        </div>
        <div className="form-grid">
          <label>
            Profession
            <input name="profession" placeholder="Profession" />
          </label>
          <label>
            Education
            <input name="education" placeholder="Qualification" />
          </label>
          <label className="form-span-2">
            Notes
            <textarea
              name="notes"
              rows={2}
              placeholder="Anything useful for your family record"
            />
          </label>
        </div>
      </div>
      <fieldset className="family-visibility-options">
        <legend>
          <ShieldCheck /> Who can see this connection?
        </legend>
        {(
          [
            [
              "approved_members",
              "Community members",
              "Visible to signed-in community members",
            ],
            ["private", "Only me", "Hidden from every other member"],
          ] as const
        ).map(([value, title, note]) => (
          <label key={value} className={visibility === value ? "selected" : ""}>
            <input
              type="radio"
              checked={visibility === value}
              onChange={() => setVisibility(value)}
            />
            <span>
              <strong>{title}</strong>
              <small>{note}</small>
            </span>
          </label>
        ))}
      </fieldset>
      <button
        className="button button-solid button-large full-width"
        type="submit"
      >
        Add family member <ArrowRight />
      </button>
    </form>
  );
}

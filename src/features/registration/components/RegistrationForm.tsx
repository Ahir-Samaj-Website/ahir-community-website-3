import type { FormEvent } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  MapPin,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { StyledSelect } from "../../../shared/components/StyledSelect";
export function RegistrationForm({
  onSubmit,
}: {
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}) {
  return (
    <form onSubmit={onSubmit} className="modal-form profile-registration-form">
      <p className="eyebrow">
        <span /> Join Vadodara Ahir Samaj
      </p>
      <h2>Create your member profile</h2>
      <p>
        Tell us about yourself. After review, you can choose exactly which
        details appear to approved members.
      </p>
      <div className="profile-form-section">
        <div className="profile-form-title">
          <UserRound />
          <span>
            <strong>Personal details</strong>
            <small>Basic information for your community profile</small>
          </span>
        </div>
        <div className="form-grid">
          <label>
            Full name
            <input
              name="fullName"
              required
              placeholder="First, middle and last name"
            />
          </label>
          <label>
            Gender
            <StyledSelect name="gender" defaultValue="">
              <option value="" disabled>
                Select gender
              </option>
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
            Email address
            <input
              name="email"
              required
              type="email"
              placeholder="yourname@gmail.com"
            />
          </label>
          <label>
            Phone number
            <input
              name="phone"
              required
              type="tel"
              placeholder="+91 98765 43210"
            />
          </label>
        </div>
      </div>
      <div className="profile-form-section">
        <div className="profile-form-title">
          <MapPin />
          <span>
            <strong>Current and native location</strong>
            <small>Help members find community near them</small>
          </span>
        </div>
        <div className="form-grid">
          <label>
            Current area
            <input name="area" required placeholder="e.g. Gotri, Manjalpur" />
          </label>
          <label>
            Current city
            <input name="city" defaultValue="Vadodara" required />
          </label>
          <label>
            State
            <input name="state" defaultValue="Gujarat" />
          </label>
          <label>
            Country
            <input name="country" defaultValue="India" />
          </label>
          <label>
            Native village / place
            <input name="nativePlace" placeholder="Village or hometown" />
          </label>
          <label>
            Family surname / branch
            <input name="familyBranch" placeholder="Family branch or ઓળખ" />
          </label>
        </div>
      </div>
      <div className="profile-form-section">
        <div className="profile-form-title">
          <BriefcaseBusiness />
          <span>
            <strong>Education and work</strong>
            <small>Optional details that make the directory more useful</small>
          </span>
        </div>
        <div className="form-grid">
          <label>
            Profession
            <input name="profession" placeholder="Your profession" />
          </label>
          <label>
            Employer / business
            <input name="employer" placeholder="Company or business name" />
          </label>
          <label>
            Highest education
            <input name="education" placeholder="Degree or qualification" />
          </label>
          <label>
            Interests
            <input name="interests" placeholder="Community service, sports…" />
          </label>
          <label className="form-span-2">
            Short introduction
            <textarea
              name="bio"
              rows={3}
              placeholder="A little about you and your connection to Vadodara"
            />
          </label>
        </div>
      </div>
      <div className="profile-form-section privacy-form-section">
        <div className="profile-form-title">
          <ShieldCheck />
          <span>
            <strong>Default visibility</strong>
            <small>You can adjust every field later</small>
          </span>
        </div>
        <div className="form-grid">
          <label>
            Phone visible to
            <StyledSelect name="phoneVisibility" defaultValue="private">
              <option value="private">Only me</option>
              <option value="members">Approved members</option>
            </StyledSelect>
          </label>
          <label>
            Email visible to
            <StyledSelect name="emailVisibility" defaultValue="private">
              <option value="private">Only me</option>
              <option value="members">Approved members</option>
            </StyledSelect>
          </label>
          <label>
            Blood group visible to
            <StyledSelect name="bloodGroupVisibility" defaultValue="private">
              <option value="private">Only me</option>
              <option value="members">Approved members</option>
            </StyledSelect>
          </label>
        </div>
      </div>
      <label className="consent">
        <input type="checkbox" required />
        <span>
          I confirm I belong to the Vadodara Ahir Samaj community and agree to
          profile verification.
        </span>
      </label>
      <button
        className="button button-solid button-large full-width"
        type="submit"
      >
        Submit profile for review <ArrowRight size={18} />
      </button>
    </form>
  );
}

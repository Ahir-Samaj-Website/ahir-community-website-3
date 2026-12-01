import { ShieldCheck } from "lucide-react";
import type { PrivacyField, PrivacySettings } from "../types";

const fieldLabels: Record<PrivacyField, [string, string]> = {
  phone: ["Phone number", "Hidden by default"],
  email: ["Email address", "Approved members"],
  location: ["Current city", "Shown in directory"],
  nativePlace: ["Native place", "Helps families reconnect"],
  birthday: ["Date of birth", "Hidden by default"],
  family: ["Family relationships", "Approved members"],
};

type PrivacyPanelProps = {
  privacy: PrivacySettings;
  onChange: (value: PrivacySettings) => void;
  onSave: () => void;
};

export function PrivacyPanel({ privacy, onChange, onSave }: PrivacyPanelProps) {
  return (
    <div className="privacy-modal">
      <div className="modal-icon">
        <ShieldCheck />
      </div>
      <p className="eyebrow">Profile privacy</p>
      <h2>Choose what members can see</h2>
      <p>
        You can update these settings anytime. Sensitive fields start private.
      </p>
      <div className="toggle-list">
        {Object.entries(fieldLabels).map(([key, [title, note]]) => {
          const field = key as PrivacyField;
          return (
            <button
              key={field}
              className="toggle-row"
              onClick={() => onChange({ ...privacy, [field]: !privacy[field] })}
            >
              <span>
                <strong>{title}</strong>
                <small>{note}</small>
              </span>
              <span className={privacy[field] ? "toggle on" : "toggle"}>
                <i />
              </span>
            </button>
          );
        })}
      </div>
      <button className="button button-solid full-width" onClick={onSave}>
        Save privacy choices
      </button>
    </div>
  );
}

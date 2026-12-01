import { Network, Search, ShieldCheck } from "lucide-react";
import type { Member } from "../types";
import { MemberDirectory } from "./MemberDirectory";
import { FamilySection } from "../../families/components/FamilySection";

export type MemberWorkspaceView = "directory" | "family";
type Props = {
  view: MemberWorkspaceView;
  onViewChange: (view: MemberWorkspaceView) => void;
  onOpenProfile: (member: Member) => void;
  onNotice: (message: string) => void;
};
export function MemberWorkspace({
  view,
  onViewChange,
  onOpenProfile,
  onNotice,
}: Props) {
  return (
    <section className="member-workspace" id="directory">
      <div className="member-workspace-bar">
        <div className="page-shell">
          <div>
            <span>
              <ShieldCheck />
            </span>
            <p>
              <strong>Your member workspace</strong>
              <small>Approved member access</small>
            </p>
          </div>
          <nav aria-label="Member workspace">
            <button
              className={view === "directory" ? "active" : ""}
              onClick={() => onViewChange("directory")}
            >
              <Search /> Member directory
            </button>
            <button
              className={view === "family" ? "active" : ""}
              onClick={() => onViewChange("family")}
            >
              <Network /> Manage family
            </button>
          </nav>
        </div>
      </div>
      {view === "directory" ? (
        <MemberDirectory onOpenProfile={onOpenProfile} onNotice={onNotice} />
      ) : (
        <FamilySection onNotice={onNotice} />
      )}
    </section>
  );
}

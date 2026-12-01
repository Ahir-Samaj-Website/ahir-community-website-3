import { type CSSProperties, useState } from "react";
import {
  EyeOff,
  GitFork,
  LayoutGrid,
  List,
  Minus,
  Network,
  Plus,
  UserPlus,
} from "lucide-react";
import type {
  FamilyMember,
  FamilyRelationship,
  FamilyVisibility,
} from "../types";
import { FamilyMemberDetails } from "./FamilyMemberDetails";

type FamilyTreeProps = {
  members: FamilyMember[];
  relationships: FamilyRelationship[];
  generations: [number, FamilyMember[]][];
  selectedMemberId: string;
  onSelectMember: (id: string) => void;
  onAddRelative: () => void;
  onVisibilityChange: (
    relationshipId: string,
    visibility: FamilyVisibility,
  ) => void;
  onNotice: (message: string) => void;
};

type FamilyView = "map" | "generations" | "list" | "organization";
const generationLabels = [
  "Grandparents",
  "Parents",
  "Current generation",
  "Children",
  "Grandchildren",
];

function PersonNode({
  person,
  relationship,
  selected,
  onSelect,
}: {
  person: FamilyMember;
  relationship?: FamilyRelationship;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      className={`family-person-card ${selected ? "selected" : ""}`}
      onClick={onSelect}
      aria-pressed={selected}
    >
      <span
        className="family-person-avatar"
        style={{ background: person.color }}
      >
        {person.initials}
      </span>
      <span className="family-person-copy">
        <strong>{person.name}</strong>
        <small>
          {person.relation}
          {person.birthYear ? ` · ${person.birthYear}` : ""}
        </small>
      </span>
      {relationship?.visibility === "private" && (
        <b title="Private branch">
          <EyeOff />
        </b>
      )}
    </button>
  );
}

export function FamilyTree({
  members,
  relationships,
  generations,
  selectedMemberId,
  onSelectMember,
  onAddRelative,
  onVisibilityChange,
  onNotice,
}: FamilyTreeProps) {
  const [view, setView] = useState<FamilyView>("map");
  const [organizationZoom, setOrganizationZoom] = useState(1);
  const changeZoom = (step: number) =>
    setOrganizationZoom((current) =>
      Math.min(1.4, Math.max(0.7, Number((current + step).toFixed(1)))),
    );
  const selectedMember =
    members.find((member) => member.id === selectedMemberId) || members[0];
  const selectedRelationship = relationships.find(
    (item) => item.memberId === selectedMember.id,
  );
  const connectedTo = members.find(
    (member) => member.id === selectedRelationship?.connectedToId,
  );
  const privateCount = relationships.filter(
    (item) => item.visibility === "private",
  ).length;

  return (
    <div className="family-workspace family-workspace-v3">
      <header className="family-workspace-header">
        <div className="family-workspace-title">
          <span className="family-workspace-mark">
            <Network />
          </span>
          <div>
            <p>Ahir family</p>
            <h3>Your family map</h3>
            <small>Last updated in this browser session</small>
          </div>
        </div>
        <div className="family-overview-stats">
          <span>
            <strong>{generations.length}</strong>
            <small>Generations</small>
          </span>
          <span>
            <strong>{members.length}</strong>
            <small>People</small>
          </span>
        </div>
        <button className="family-header-add" onClick={onAddRelative}>
          <UserPlus /> Add relative
        </button>
      </header>

      <div className="family-workspace-body">
        <section className="family-map-panel">
          <div className="family-map-hint">
            <span className="family-map-live">
              <i />
              Interactive family map
            </span>
            <p>
              Select a person to see their relationship, information and privacy
              settings.
            </p>
            <div className="family-view-actions">
              <div
                className="family-view-toggle"
                role="group"
                aria-label="Family display"
              >
                <button
                  className={view === "map" ? "active" : ""}
                  onClick={() => setView("map")}
                  aria-pressed={view === "map"}
                >
                  <Network />
                  Map
                </button>
                <button
                  className={view === "generations" ? "active" : ""}
                  onClick={() => setView("generations")}
                  aria-pressed={view === "generations"}
                >
                  <LayoutGrid />
                  Generations
                </button>
                <button
                  className={view === "list" ? "active" : ""}
                  onClick={() => setView("list")}
                  aria-pressed={view === "list"}
                >
                  <List />
                  List
                </button>
                <button
                  className={view === "organization" ? "active" : ""}
                  onClick={() => setView("organization")}
                  aria-pressed={view === "organization"}
                >
                  <GitFork />
                  Organization
                </button>
              </div>
            </div>
          </div>

          <div className="family-map-scroll">
            <div
              className={`family-map family-view-${view}`}
              style={
                view === "organization"
                  ? ({ "--family-zoom": organizationZoom } as CSSProperties)
                  : undefined
              }
            >
              {generations.map(([generation, people], index) => (
                <div className="family-generation" key={generation}>
                  <div className="family-generation-heading">
                    <span>{generation + 1}</span>
                    <strong>
                      {generationLabels[generation] ||
                        `Generation ${generation + 1}`}
                    </strong>
                    <i />
                  </div>
                  <div className="family-generation-people">
                    {people.map((person) => {
                      const relationship = relationships.find(
                        (item) => item.memberId === person.id,
                      );
                      return (
                        <PersonNode
                          key={person.id}
                          person={person}
                          relationship={relationship}
                          selected={person.id === selectedMember.id}
                          onSelect={() => onSelectMember(person.id)}
                        />
                      );
                    })}
                  </div>
                  {index < generations.length - 1 && (
                    <div className="family-generation-connector" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {view === "organization" && (
            <div
              className="family-zoom-controls"
              role="group"
              aria-label="Organization view zoom"
            >
              <button
                onClick={() => changeZoom(-0.1)}
                disabled={organizationZoom <= 0.7}
                aria-label="Zoom out"
              >
                <Minus />
              </button>
              <button
                className="family-zoom-level"
                onClick={() => setOrganizationZoom(1)}
                aria-label="Reset zoom to 100 percent"
              >
                {Math.round(organizationZoom * 100)}%
              </button>
              <button
                onClick={() => changeZoom(0.1)}
                disabled={organizationZoom >= 1.4}
                aria-label="Zoom in"
              >
                <Plus />
              </button>
            </div>
          )}

          {privateCount > 0 && (
            <div className="family-map-footer">
              <EyeOff /> {privateCount}{" "}
              {privateCount === 1 ? "branch is" : "branches are"} visible only
              to you.
            </div>
          )}
        </section>

        <FamilyMemberDetails
          member={selectedMember}
          relationship={selectedRelationship}
          connectedTo={connectedTo}
          onVisibilityChange={(visibility) =>
            selectedRelationship &&
            onVisibilityChange(selectedRelationship.id, visibility)
          }
          onAddRelative={onAddRelative}
          onNotice={onNotice}
        />
      </div>
    </div>
  );
}

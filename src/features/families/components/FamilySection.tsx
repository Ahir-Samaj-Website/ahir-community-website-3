import { useState } from "react";
import { Modal } from "../../../shared/components/feedback/Modal";
import { useFamilyTree } from "../hooks/useFamilyTree";
import { AddRelativeForm } from "./AddRelativeForm";
import { FamilyTree } from "./FamilyTree";

export function FamilySection({
  onNotice,
}: {
  onNotice: (message: string) => void;
}) {
  const family = useFamilyTree();
  const [selectedMemberId, setSelectedMemberId] = useState("yash");
  const [addingRelative, setAddingRelative] = useState(false);

  return (
    <section
      className="family-section family-section-redesign family-v3 family-compact"
      id="family"
    >
      <div className="page-shell family-tree-shell">
        <FamilyTree
          members={family.members}
          relationships={family.relationships}
          generations={family.generations}
          selectedMemberId={selectedMemberId}
          onSelectMember={setSelectedMemberId}
          onAddRelative={() => setAddingRelative(true)}
          onVisibilityChange={(id, visibility) => {
            family.updateVisibility(id, visibility);
            onNotice("Family branch privacy updated.");
          }}
          onNotice={onNotice}
        />
      </div>
      <Modal open={addingRelative} onClose={() => setAddingRelative(false)}>
        <AddRelativeForm
          members={family.members}
          selectedMemberId={selectedMemberId}
          onSubmit={(input) => {
            const id = family.addRelative(input);
            if (id) setSelectedMemberId(id);
            setAddingRelative(false);
            onNotice("Relative added to your family tree.");
          }}
        />
      </Modal>
    </section>
  );
}

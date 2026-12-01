import { useMemo, useState } from "react";
import { initialFamilyTree } from "../data/familyMembers";
import type {
  AddRelativeInput,
  FamilyTreeState,
  FamilyVisibility,
} from "../types";

const storageKey = "ahir-family-tree-preview-v2";
const palette = ["#d9e4cf", "#efd1bf", "#c8dce2", "#e7d8af", "#dfc9dc"];
function readTree(): FamilyTreeState {
  try {
    const stored = sessionStorage.getItem(storageKey);
    if (!stored) return initialFamilyTree;
    const tree = JSON.parse(stored) as FamilyTreeState;
    return {
      ...tree,
      relationships: tree.relationships.map((item) => ({
        ...item,
        status: "verified",
      })),
    };
  } catch {
    return initialFamilyTree;
  }
}
function generationOffset(relationship: string) {
  if (
    ["Father", "Mother", "Father-in-law", "Mother-in-law"].includes(
      relationship,
    )
  )
    return -1;
  if (["Grandfather", "Grandmother"].includes(relationship)) return -2;
  if (["Son", "Daughter"].includes(relationship)) return 1;
  if (["Grandson", "Granddaughter"].includes(relationship)) return 2;
  return 0;
}
function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function useFamilyTree() {
  const [tree, setTree] = useState<FamilyTreeState>(readTree);
  const save = (next: FamilyTreeState) => {
    setTree(next);
    sessionStorage.setItem(storageKey, JSON.stringify(next));
  };
  const addRelative = (input: AddRelativeInput) => {
    const connectedTo = tree.members.find(
      (member) => member.id === input.connectedToId,
    );
    if (!connectedTo) return null;
    const id = `member-${Date.now()}`;
    const member = {
      id,
      initials: initials(input.fullName),
      name: input.fullName,
      relation: input.relationship,
      birthYear: input.birthYear || undefined,
      dateOfBirth: input.dateOfBirth || undefined,
      gender: input.gender || undefined,
      bloodGroup: input.bloodGroup || undefined,
      email: input.email || undefined,
      phone: input.phone || undefined,
      area: input.area || undefined,
      currentCity: input.currentCity || undefined,
      state: input.state || undefined,
      country: input.country || undefined,
      nativePlace: input.nativePlace || undefined,
      profession: input.profession || undefined,
      education: input.education || undefined,
      maritalStatus: input.maritalStatus || undefined,
      notes: input.notes || undefined,
      color: palette[tree.members.length % palette.length],
      generation: Math.max(
        0,
        connectedTo.generation + generationOffset(input.relationship),
      ),
    };
    const relationship = {
      id: `relationship-${Date.now()}`,
      memberId: id,
      connectedToId: input.connectedToId,
      relationship: input.relationship,
      status: "verified" as const,
      visibility: input.visibility,
      createdAt: new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).format(new Date()),
    };
    save({
      members: [...tree.members, member],
      relationships: [...tree.relationships, relationship],
    });
    return id;
  };
  const updateVisibility = (
    relationshipId: string,
    visibility: FamilyVisibility,
  ) =>
    save({
      ...tree,
      relationships: tree.relationships.map((item) =>
        item.id === relationshipId ? { ...item, visibility } : item,
      ),
    });
  const resetPreview = () => {
    sessionStorage.removeItem(storageKey);
    setTree(initialFamilyTree);
  };
  const generations = useMemo(() => {
    const grouped = new Map<number, typeof tree.members>();
    tree.members.forEach((member) =>
      grouped.set(member.generation, [
        ...(grouped.get(member.generation) || []),
        member,
      ]),
    );
    return [...grouped.entries()].sort(([a], [b]) => a - b);
  }, [tree.members]);
  return { ...tree, generations, addRelative, updateVisibility, resetPreview };
}

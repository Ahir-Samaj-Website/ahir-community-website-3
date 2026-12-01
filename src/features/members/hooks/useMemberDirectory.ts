import { useMemo, useState } from "react";
import { members } from "../data/members";

export const ALL_AREAS = "All Vadodara areas";
export const ALL_PROFESSIONS = "All professions";
export const ALL_NATIVE_PLACES = "All native places";
export const ALL_FAMILIES = "All families";
export const ALL_BLOOD_GROUPS = "All blood groups";

export const vadodaraAreas = [
  ALL_AREAS,
  ...Array.from(
    new Set(members.map((member) => member.location.split(",")[0].trim())),
  ).sort(),
];
export const professions = [
  ALL_PROFESSIONS,
  ...Array.from(new Set(members.map((member) => member.role))).sort(),
];
export const nativePlaces = [
  ALL_NATIVE_PLACES,
  ...Array.from(new Set(members.map((member) => member.nativePlace))).sort(),
];
export const families = [
  ALL_FAMILIES,
  ...Array.from(new Set(members.map((member) => member.family))).sort(),
];
export const bloodGroups = [
  ALL_BLOOD_GROUPS,
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
];
export const sortOptions = [
  "Name A–Z",
  "Name Z–A",
  "Profession A–Z",
  "Area A–Z",
  "Verified first",
];

export function useMemberDirectory() {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState(ALL_AREAS);
  const [profession, setProfession] = useState(ALL_PROFESSIONS);
  const [nativePlace, setNativePlace] = useState(ALL_NATIVE_PLACES);
  const [family, setFamily] = useState(ALL_FAMILIES);
  const [bloodGroup, setBloodGroup] = useState(ALL_BLOOD_GROUPS);
  const [sortBy, setSortBy] = useState(sortOptions[0]);

  const filteredMembers = useMemo(() => {
    const result = members.filter((member) => {
      const haystack =
        `${member.name} ${member.role} ${member.location} ${member.nativePlace} ${member.family} ${member.interests.join(" ")} ${member.bloodGroup}`.toLowerCase();
      const matchesQuery = haystack.includes(query.trim().toLowerCase());
      const matchesLocation =
        location === ALL_AREAS || member.location.startsWith(location);
      const matchesProfession =
        profession === ALL_PROFESSIONS || member.role === profession;
      const matchesNativePlace =
        nativePlace === ALL_NATIVE_PLACES || member.nativePlace === nativePlace;
      const matchesFamily = family === ALL_FAMILIES || member.family === family;
      const matchesBloodGroup =
        bloodGroup === ALL_BLOOD_GROUPS || member.bloodGroup === bloodGroup;
      return (
        matchesQuery &&
        matchesLocation &&
        matchesProfession &&
        matchesNativePlace &&
        matchesFamily &&
        matchesBloodGroup
      );
    });

    return [...result].sort((a, b) => {
      if (sortBy === "Name Z–A") return b.name.localeCompare(a.name);
      if (sortBy === "Profession A–Z")
        return a.role.localeCompare(b.role) || a.name.localeCompare(b.name);
      if (sortBy === "Area A–Z")
        return (
          a.location.localeCompare(b.location) || a.name.localeCompare(b.name)
        );
      if (sortBy === "Verified first")
        return (
          Number(b.verified) - Number(a.verified) ||
          a.name.localeCompare(b.name)
        );
      return a.name.localeCompare(b.name);
    });
  }, [query, location, profession, nativePlace, family, bloodGroup, sortBy]);

  const activeFilterCount = [
    location !== ALL_AREAS,
    profession !== ALL_PROFESSIONS,
    nativePlace !== ALL_NATIVE_PLACES,
    family !== ALL_FAMILIES,
    bloodGroup !== ALL_BLOOD_GROUPS,
    sortBy !== sortOptions[0],
  ].filter(Boolean).length;

  const clearFilters = () => {
    setQuery("");
    setLocation(ALL_AREAS);
    setProfession(ALL_PROFESSIONS);
    setNativePlace(ALL_NATIVE_PLACES);
    setFamily(ALL_FAMILIES);
    setBloodGroup(ALL_BLOOD_GROUPS);
    setSortBy(sortOptions[0]);
  };

  return {
    query,
    setQuery,
    location,
    setLocation,
    profession,
    setProfession,
    nativePlace,
    setNativePlace,
    family,
    setFamily,
    bloodGroup,
    setBloodGroup,
    sortBy,
    setSortBy,
    activeFilterCount,
    clearFilters,
    filteredMembers,
  };
}

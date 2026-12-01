import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  ArrowUpDown,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Home,
  MapPin,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  X,
} from "lucide-react";
import type { Member } from "../types";
import { MemberCard } from "./MemberCard";
import { StyledSelect } from "../../../shared/components/StyledSelect";
import {
  bloodGroups,
  families,
  nativePlaces,
  professions,
  sortOptions,
  useMemberDirectory,
  vadodaraAreas,
} from "../hooks/useMemberDirectory";

type MemberDirectoryProps = {
  onOpenProfile: (member: Member) => void;
  onNotice: (message: string) => void;
};

type FilterSelectProps = {
  icon: typeof MapPin;
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};

function FilterSelect({
  icon: Icon,
  label,
  value,
  options,
  onChange,
}: FilterSelectProps) {
  return (
    <label className="directory-filter-control">
      <span>
        <Icon />
        {label}
      </span>
      <StyledSelect value={value} onValueChange={onChange} ariaLabel={label}>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </StyledSelect>
    </label>
  );
}

const membersPerPage = 6;

export function MemberDirectory({ onOpenProfile }: MemberDirectoryProps) {
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const directory = useMemberDirectory();
  const {
    query,
    setQuery,
    location,
    setLocation,
    filteredMembers,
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
  } = directory;
  const selectedFilters: Array<{
    key: string;
    label: string;
    remove: () => void;
  }> = [];
  if (query.trim())
    selectedFilters.push({
      key: "query",
      label: `Search: ${query.trim()}`,
      remove: () => setQuery(""),
    });
  if (location !== vadodaraAreas[0])
    selectedFilters.push({
      key: "location",
      label: `Location: ${location}`,
      remove: () => setLocation(vadodaraAreas[0]),
    });
  if (profession !== professions[0])
    selectedFilters.push({
      key: "profession",
      label: `Profession: ${profession}`,
      remove: () => setProfession(professions[0]),
    });
  if (bloodGroup !== bloodGroups[0])
    selectedFilters.push({
      key: "bloodGroup",
      label: `Blood group: ${bloodGroup}`,
      remove: () => setBloodGroup(bloodGroups[0]),
    });
  if (nativePlace !== nativePlaces[0])
    selectedFilters.push({
      key: "nativePlace",
      label: `Native place: ${nativePlace}`,
      remove: () => setNativePlace(nativePlaces[0]),
    });
  if (family !== families[0])
    selectedFilters.push({
      key: "family",
      label: `Family: ${family}`,
      remove: () => setFamily(families[0]),
    });
  if (sortBy !== sortOptions[0])
    selectedFilters.push({
      key: "sortBy",
      label: `Sort: ${sortBy}`,
      remove: () => setSortBy(sortOptions[0]),
    });
  const moreFilterCount = [
    bloodGroup !== bloodGroups[0],
    nativePlace !== nativePlaces[0],
    family !== families[0],
    sortBy !== sortOptions[0],
  ].filter(Boolean).length;
  const totalPages = Math.max(
    1,
    Math.ceil(filteredMembers.length / membersPerPage),
  );
  const pageStart = (currentPage - 1) * membersPerPage;
  const visibleMembers = filteredMembers.slice(
    pageStart,
    pageStart + membersPerPage,
  );

  const goToPage = (page: number) => {
    setCurrentPage(Math.min(totalPages, Math.max(1, page)));
    window.requestAnimationFrame(() =>
      document
        .getElementById("member-results")
        ?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [query, location, profession, bloodGroup, nativePlace, family, sortBy]);
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  useEffect(() => {
    if (!showFilters) return;
    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowFilters(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [showFilters]);

  return (
    <section
      className="directory-section page-shell"
      id="member-directory-content"
    >
      <div className="search-panel">
        <label className="search-field">
          <span className="directory-field-icon">
            <Search size={19} />
          </span>
          <span className="directory-field-stack">
            <small>Search directory</small>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Name, profession, area or family"
            />
          </span>
        </label>
        <label
          className={`select-field${location !== vadodaraAreas[0] ? " has-selection" : ""}`}
        >
          <span className="directory-field-icon">
            <MapPin size={18} />
          </span>
          <span className="directory-field-stack">
            <small>Location</small>
            <StyledSelect
              className="directory-location-select"
              value={location}
              onValueChange={setLocation}
              ariaLabel="Member location"
            >
              {vadodaraAreas.map((area, index) => (
                <option key={area} value={area}>
                  {index === 0 ? "All areas" : area}
                </option>
              ))}
            </StyledSelect>
          </span>
        </label>
        <label
          className={`select-field${profession !== professions[0] ? " has-selection" : ""}`}
        >
          <span className="directory-field-icon">
            <Briefcase size={18} />
          </span>
          <span className="directory-field-stack">
            <small>Profession</small>
            <StyledSelect
              value={profession}
              onValueChange={setProfession}
              ariaLabel="Member profession"
            >
              {professions.map((item, index) => (
                <option key={item} value={item}>
                  {index === 0 ? "Profession" : item}
                </option>
              ))}
            </StyledSelect>
          </span>
        </label>
        <button
          className={`button button-outline directory-filter-toggle directory-filter-inline${showFilters ? " active" : ""}`}
          onClick={() => setShowFilters((value) => !value)}
          aria-expanded={showFilters}
          aria-controls="directory-more-filters"
        >
          <SlidersHorizontal size={17} /> More filters{" "}
          {moreFilterCount > 0 && <b>{moreFilterCount}</b>}
        </button>
      </div>
      {selectedFilters.length > 0 && (
        <div className="directory-selected-filters" aria-live="polite">
          <strong>Selected filters</strong>
          <div>
            {selectedFilters.map((filter) => (
              <button
                type="button"
                key={filter.key}
                onClick={filter.remove}
                title={`Remove ${filter.label}`}
              >
                <span>{filter.label}</span>
                <X size={13} />
              </button>
            ))}
          </div>
          <button
            type="button"
            className="directory-clear-selected"
            onClick={clearFilters}
          >
            Clear all
          </button>
        </div>
      )}

      {showFilters &&
        createPortal(
          <div className="directory-filter-portal modern-member-portal">
            <div
              className="directory-filter-overlay"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) setShowFilters(false);
              }}
            >
              <div
                className="directory-filter-panel"
                id="directory-more-filters"
                role="dialog"
                aria-modal="true"
                aria-labelledby="directory-filter-title"
              >
                <div className="directory-filter-heading">
                  <div>
                    <span>
                      <SlidersHorizontal />
                    </span>
                    <p>
                      <strong id="directory-filter-title">
                        Refine your directory
                      </strong>
                      <small>
                        Combine filters to find the right community members.
                      </small>
                    </p>
                  </div>
                  <div className="directory-filter-actions">
                    <button
                      className="directory-filter-clear"
                      onClick={clearFilters}
                      disabled={!activeFilterCount && !query}
                    >
                      Clear all
                    </button>
                    <button
                      className="directory-filter-close"
                      onClick={() => setShowFilters(false)}
                      aria-label="Close more filters"
                    >
                      <X />
                    </button>
                  </div>
                </div>
                <div className="directory-filter-grid">
                  <FilterSelect
                    icon={Droplets}
                    label="Blood group"
                    value={bloodGroup}
                    options={bloodGroups}
                    onChange={setBloodGroup}
                  />
                  <FilterSelect
                    icon={Home}
                    label="Native place"
                    value={nativePlace}
                    options={nativePlaces}
                    onChange={setNativePlace}
                  />
                  <FilterSelect
                    icon={Users}
                    label="Family"
                    value={family}
                    options={families}
                    onChange={setFamily}
                  />
                  <FilterSelect
                    icon={ArrowUpDown}
                    label="Sort results"
                    value={sortBy}
                    options={sortOptions}
                    onChange={setSortBy}
                  />
                </div>
                <div className="directory-filter-footer">
                  <span>
                    <ShieldCheck />
                    Only information each member has chosen to share is shown.
                  </span>
                  <button
                    onClick={() => {
                      setShowFilters(false);
                      document
                        .getElementById("member-results")
                        ?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                    }}
                  >
                    Show {filteredMembers.length}{" "}
                    {filteredMembers.length === 1 ? "member" : "members"}{" "}
                    <ArrowRight />
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}

      <div className="results-row" id="member-results">
        <span>
          {filteredMembers.length ? (
            <>
              Showing{" "}
              <strong>
                {pageStart + 1}–
                {Math.min(pageStart + membersPerPage, filteredMembers.length)}
              </strong>{" "}
              of {filteredMembers.length} members
            </>
          ) : (
            <>
              <strong>0</strong> members found
            </>
          )}
        </span>
        <span className="private-note">
          <ShieldCheck size={15} /> Contact details respect each member’s
          privacy choices
        </span>
      </div>
      <div className="member-grid">
        {visibleMembers.map((member) => (
          <MemberCard
            key={member.id}
            member={member}
            onOpen={() => onOpenProfile(member)}
          />
        ))}
        {!filteredMembers.length && (
          <div className="empty-state">
            <Search size={32} />
            <h3>No members found</h3>
            <p>Try broader filters or clear the current selection.</p>
            <button className="button button-outline" onClick={clearFilters}>
              Clear all filters
            </button>
          </div>
        )}
      </div>
      {filteredMembers.length > 0 && (
        <nav
          className="directory-pagination"
          aria-label="Member directory pages"
        >
          <button
            type="button"
            className="directory-page-step"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft /> <span>Previous</span>
          </button>
          <div>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  type="button"
                  key={page}
                  className={page === currentPage ? "active" : ""}
                  onClick={() => goToPage(page)}
                  aria-current={page === currentPage ? "page" : undefined}
                  aria-label={`Page ${page}`}
                >
                  {page}
                </button>
              ),
            )}
          </div>
          <button
            type="button"
            className="directory-page-step"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <span>Next</span> <ChevronRight />
          </button>
        </nav>
      )}
    </section>
  );
}

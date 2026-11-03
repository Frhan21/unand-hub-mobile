export type AcademicSelection = { id: string; label: string };

export type DirectoryFilter = {
  faculty: AcademicSelection | null;
  studyProgram: AcademicSelection | null;
};

export const emptyDirectoryFilter: DirectoryFilter = {
  faculty: null,
  studyProgram: null,
};

export function createFilterDraft(applied: DirectoryFilter): DirectoryFilter {
  return { ...applied };
}

export function resetFilterDraft(): DirectoryFilter {
  return { ...emptyDirectoryFilter };
}

export function applyFilterDraft(draft: DirectoryFilter): DirectoryFilter {
  return { ...draft };
}

export function serializeDirectoryFilter(filter: DirectoryFilter) {
  return {
    ...(filter.faculty ? { faculty_id: filter.faculty.id } : {}),
    ...(filter.studyProgram ? { study_program_id: filter.studyProgram.id } : {}),
  };
}

export function activeFilterCount(filter: DirectoryFilter): number {
  return Number(Boolean(filter.faculty)) + Number(Boolean(filter.studyProgram));
}

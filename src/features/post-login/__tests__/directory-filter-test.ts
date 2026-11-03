import {
  activeFilterCount,
  applyFilterDraft,
  createFilterDraft,
  emptyDirectoryFilter,
  resetFilterDraft,
  serializeDirectoryFilter,
} from '@/features/post-login/model/directory-filter';

describe('directory filter draft', () => {
  test('draft changes remain independent until applied', () => {
    const applied = { ...emptyDirectoryFilter };
    const draft = createFilterDraft(applied);
    draft.faculty = { id: 'faculty-id', label: 'Teknik' };

    expect(applied.faculty).toBeNull();
    expect(applyFilterDraft(draft)).toEqual({
      faculty: { id: 'faculty-id', label: 'Teknik' },
      studyProgram: null,
    });
  });

  test('faculty and study program serialize independently as UUID filters', () => {
    expect(serializeDirectoryFilter({
      faculty: { id: 'faculty-id', label: 'Teknik' },
      studyProgram: { id: 'program-id', label: 'Informatika' },
    })).toEqual({ faculty_id: 'faculty-id', study_program_id: 'program-id' });
  });

  test('reset clears draft and active count reports both selections', () => {
    expect(resetFilterDraft()).toEqual(emptyDirectoryFilter);
    expect(activeFilterCount({
      faculty: { id: 'faculty-id', label: 'Teknik' },
      studyProgram: { id: 'program-id', label: 'Informatika' },
    })).toBe(2);
  });
});

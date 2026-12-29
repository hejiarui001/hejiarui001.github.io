export type ProjectStatus = 'Active' | 'Maintained' | 'Archived';

const STATUS_BADGE_MAP: Record<ProjectStatus, string> = {
  Active: 'badge-green',
  Maintained: 'badge-amber',
  Archived: 'badge-muted',
};

export function getProjectStatusClass(status: ProjectStatus): string {
  return STATUS_BADGE_MAP[status] ?? 'badge-muted';
}

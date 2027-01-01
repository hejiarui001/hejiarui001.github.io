export type ProjectStatus = 'Active' | 'Maintained' | 'Archived';

const STATUS_BADGE_MAP: Record<ProjectStatus, string> = {
  Active: 'badge-green',
  Maintained: 'badge-amber',
  Archived: 'badge-muted',
};

const STATUS_LABEL_MAP: Record<ProjectStatus, string> = {
  Active: '活跃',
  Maintained: '维护中',
  Archived: '已归档',
};

export function getProjectStatusClass(status: ProjectStatus): string {
  return STATUS_BADGE_MAP[status] ?? 'badge-muted';
}

export function getProjectStatusLabel(status: ProjectStatus): string {
  return STATUS_LABEL_MAP[status] ?? status;
}

import { contentRepository } from '../services/contentRepository';

export function exportIssuesArchive(onDone: () => void): void {
  const issues = contentRepository.getIssues();
  const payload = JSON.stringify(issues, null, 2);
  const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `qingya_anthology_${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
  onDone();
}

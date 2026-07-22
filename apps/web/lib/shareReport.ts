export async function shareReport(projectId: string) {
  const url = `${window.location.origin}/dashboard/projects/${projectId}`;

  await navigator.clipboard.writeText(url);

  alert("Report link copied to clipboard!");
}
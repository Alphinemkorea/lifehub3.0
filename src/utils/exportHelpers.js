/**
 * CSV & JSON Data Export Helpers
 */

export function exportTransactionsCSV(transactions = [], currencySymbol = 'KSh') {
  if (!transactions.length) return '';
  const headers = ['ID', 'Date', 'Description', 'Category', 'Type', `Amount (${currencySymbol})`];
  const rows = transactions.map((t) => [
    `"${t.id || ''}"`,
    `"${t.date || ''}"`,
    `"${(t.description || t.title || '').replace(/"/g, '""')}"`,
    `"${t.category || ''}"`,
    `"${t.type || 'expense'}"`,
    t.amount || 0,
  ]);

  const csvContent = [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
  return csvContent;
}

export function exportStudySessionsCSV(sessions = []) {
  if (!sessions.length) return '';
  const headers = ['ID', 'Date', 'Topic', 'Course', 'Duration (Minutes)', 'Rating'];
  const rows = sessions.map((s) => [
    `"${s.id || ''}"`,
    `"${s.date || ''}"`,
    `"${(s.topic || '').replace(/"/g, '""')}"`,
    `"${(s.courseName || '').replace(/"/g, '""')}"`,
    s.durationMinutes || 0,
    s.rating || 5,
  ]);

  const csvContent = [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
  return csvContent;
}

export function downloadCSVFile(filename, csvContent) {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

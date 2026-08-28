/**
 * Calendar & iCal Export Helper (RFC 5545 Compliant)
 */

function formatICSDate(dateStr) {
  const d = dateStr ? new Date(dateStr) : new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return (
    d.getUTCFullYear() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    'T' +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    'Z'
  );
}

export function generateICSContent(data) {
  const assignments = data?.academicAssignments || [];
  const events = (data?.events || []).concat(data?.calendarEvents || []);
  const goals = data?.savingsGoals || [];

  let icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//LifeHub OS//Academic & Life Calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:LifeHub Schedule',
  ];

  // 1. Export Academic Assignments
  assignments.forEach((asg) => {
    const dueDate = asg.dueDate || new Date().toISOString().split('T')[0];
    const created = formatICSDate();
    const start = formatICSDate(dueDate + 'T09:00:00');
    const end = formatICSDate(dueDate + 'T10:00:00');

    icsLines.push(
      'BEGIN:VEVENT',
      `UID:asg_${asg.id || Math.random()}@lifehub.os`,
      `DTSTAMP:${created}`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `SUMMARY:📚 [Due] ${asg.title || 'Assignment'} (${asg.courseName || 'Course'})`,
      `DESCRIPTION:Priority: ${asg.priority || 'Medium'}\\nCourse: ${asg.courseName || 'Academics'}\\nStatus: ${asg.status || 'In Progress'}`,
      'STATUS:CONFIRMED',
      'BEGIN:VALARM',
      'TRIGGER:-PT1440M', // 1 day before alarm
      'ACTION:DISPLAY',
      `DESCRIPTION:Reminder: ${asg.title} is due tomorrow!`,
      'END:VALARM',
      'END:VEVENT'
    );
  });

  // 2. Export Standard Calendar Events
  events.forEach((ev) => {
    const evDate = ev.date || new Date().toISOString().split('T')[0];
    const created = formatICSDate();
    const start = formatICSDate(`${evDate}T${ev.time || '10:00'}:00`);
    const end = formatICSDate(`${evDate}T${ev.time ? '11:00' : '11:00'}:00`);

    icsLines.push(
      'BEGIN:VEVENT',
      `UID:ev_${ev.id || Math.random()}@lifehub.os`,
      `DTSTAMP:${created}`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `SUMMARY:${ev.title || 'LifeHub Event'}`,
      `DESCRIPTION:Category: ${ev.category || 'Personal'}\\n${ev.description || ''}`,
      'STATUS:CONFIRMED',
      'END:VEVENT'
    );
  });

  // 3. Export Savings Milestones
  goals.forEach((goal) => {
    if (goal.targetDate) {
      const created = formatICSDate();
      const start = formatICSDate(`${goal.targetDate}T09:00:00`);
      const end = formatICSDate(`${goal.targetDate}T10:00:00`);
      icsLines.push(
        'BEGIN:VEVENT',
        `UID:goal_${goal.id || Math.random()}@lifehub.os`,
        `DTSTAMP:${created}`,
        `DTSTART:${start}`,
        `DTEND:${end}`,
        `SUMMARY:🎯 Savings Target: ${goal.title}`,
        `DESCRIPTION:Target: ${goal.targetAmount} ${data?.user?.currencySymbol || 'KSh'}\\nCurrent: ${goal.currentAmount || 0}`,
        'STATUS:CONFIRMED',
        'END:VEVENT'
      );
    }
  });

  icsLines.push('END:VCALENDAR');
  return icsLines.join('\r\n');
}

export function downloadCalendarICS(data) {
  const icsString = generateICSContent(data);
  const blob = new Blob([icsString], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `lifehub_calendar_${new Date().toISOString().split('T')[0]}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

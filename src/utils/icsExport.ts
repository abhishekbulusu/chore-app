import { format } from 'date-fns';
import { Chore, TeamMember, Recurrence } from '../types';

const formatICSDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return format(d, "yyyyMMdd'T'HHmmss");
};

const escapeICSText = (text: string): string => {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\n/g, '\\n');
};

const getICSRecurrence = (recurrence: Recurrence): string => {
  const { type, interval, endDate, daysOfWeek } = recurrence;

  let rrule = 'RRULE:';

  switch (type) {
    case 'daily':
      rrule += `FREQ=DAILY;INTERVAL=${interval}`;
      break;
    case 'weekly':
      rrule += `FREQ=WEEKLY;INTERVAL=${interval}`;
      if (daysOfWeek && daysOfWeek.length > 0) {
        const days = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
        rrule += `;BYDAY=${daysOfWeek.map(d => days[d]).join(',')}`;
      }
      break;
    case 'monthly':
      rrule += `FREQ=MONTHLY;INTERVAL=${interval}`;
      break;
  }

  if (endDate) {
    rrule += `;UNTIL=${formatICSDate(endDate)}`;
  }

  return rrule;
};

const getPriorityValue = (priority: Chore['priority']): number => {
  switch (priority) {
    case 'high':
      return 1;
    case 'medium':
      return 5;
    case 'low':
      return 9;
    default:
      return 5;
  }
};

export const generateICS = (
  chores: Chore[],
  teamMembers: TeamMember[]
): string => {
  const getMemberName = (id: string | null): string => {
    if (!id) return '';
    const member = teamMembers.find(m => m.id === id);
    return member ? member.name : '';
  };

  const events = chores.map(chore => {
    const assigneeName = getMemberName(chore.assigneeId);
    const startDate = formatICSDate(chore.dueDate);
    const uid = `${chore.id}@chore-app`;

    let description = chore.description || '';
    if (chore.notes) {
      description += description ? `\\n\\nNotes: ${chore.notes}` : `Notes: ${chore.notes}`;
    }
    description += `\\n\\nCategory: ${chore.category}`;
    description += `\\nStatus: ${chore.status}`;

    let event = `BEGIN:VEVENT
UID:${uid}
DTSTAMP:${formatICSDate(new Date())}
DTSTART;VALUE=DATE:${startDate.split('T')[0]}
SUMMARY:${escapeICSText(chore.title)}
DESCRIPTION:${escapeICSText(description)}
PRIORITY:${getPriorityValue(chore.priority)}
CATEGORIES:${escapeICSText(chore.category)}`;

    if (assigneeName) {
      event += `\nATTENDEE;CN=${escapeICSText(assigneeName)}:mailto:${assigneeName.toLowerCase().replace(/\s+/g, '.')}@example.com`;
    }

    if (chore.recurrence) {
      event += `\n${getICSRecurrence(chore.recurrence)}`;
    }

    event += '\nEND:VEVENT';

    return event;
  });

  const calendar = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Office Chore Manager//EN
CALSCALE:GREGORIAN
METHOD:PUBLISH
X-WR-CALNAME:Office Chores
${events.join('\n')}
END:VCALENDAR`;

  return calendar;
};

export const downloadICS = (chores: Chore[], teamMembers: TeamMember[]): void => {
  const icsContent = generateICS(chores, teamMembers);
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `office-chores-${format(new Date(), 'yyyy-MM-dd')}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

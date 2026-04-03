export function getTodayKey() {
  return new Date().toISOString().split('T')[0];
}

export function getDateKey(date) {
  return new Date(date).toISOString().split('T')[0];
}

export function getDayOfWeek(dateKey) {
  const days = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  return days[new Date(dateKey + 'T12:00:00').getDay()];
}

export function getFormattedDate(date = new Date()) {
  return date.toLocaleDateString('tr-TR', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
}

export function getLastNDays(n) {
  const days = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(getTodayKey.call(null) === getDateKey(d) ? getTodayKey() : getDateKey(d));
  }
  return days;
}

export function getWeekDays() {
  return getLastNDays(7);
}

export function calculateStreak(completionDates) {
  if (!completionDates || completionDates.length === 0) return 0;

  const sorted = [...completionDates].sort().reverse();
  const today = getTodayKey();
  const yesterday = getDateKey(new Date(Date.now() - 86400000));

  if (sorted[0] !== today && sorted[0] !== yesterday) return 0;

  let streak = 1;
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1] + 'T12:00:00');
    const curr = new Date(sorted[i] + 'T12:00:00');
    const diff = (prev - curr) / 86400000;
    if (diff === 1) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

export function daysBetween(dateKey1, dateKey2) {
  const d1 = new Date(dateKey1 + 'T12:00:00');
  const d2 = new Date(dateKey2 + 'T12:00:00');
  return Math.floor(Math.abs(d2 - d1) / 86400000);
}

export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Günaydın';
  if (hour < 17) return 'İyi Öğlenler';
  return 'İyi Akşamlar';
}

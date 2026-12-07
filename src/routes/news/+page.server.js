import fs from 'fs';
import yaml from 'js-yaml';

// Visits ending within this many months before the build still count as news.
const RECENT_MONTHS = 6;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Dates are YYYY or YYYY-MM, so their strings sort chronologically.
const monthKey = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

function parts(date) {
  const [year, month] = String(date).split('-');
  return { year, month: month ? MONTHS[Number(month) - 1] : '' };
}

// "Mar 2026", "Feb–Mar 2026" or "Nov 2025 – Jan 2026".
function dates({ start, end }) {
  const [from, to] = [parts(start), parts(end)];
  const join = (...words) => words.filter(Boolean).join(' ');
  if (String(start) === String(end)) return join(from.month, from.year);
  if (from.year === to.year) return join(`${from.month}–${to.month}`, to.year);
  return `${join(from.month, from.year)} – ${join(to.month, to.year)}`;
}

// "7 December 2026". A YAML date loads as a Date at UTC midnight, and a string parses to the same.
const newsDate = date =>
  new Date(date).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export async function load() {
  // A news file holding only comments loads as undefined.
  const news = yaml.load(fs.readFileSync('static/news.yaml').toString()) ?? [];
  const visits = yaml.load(fs.readFileSync('static/visitors.yaml').toString());
  const cutoff = new Date();
  cutoff.setMonth(cutoff.getMonth() - RECENT_MONTHS);

  return {
    news: news
      .toSorted((a, b) => new Date(b.date) - new Date(a.date))
      .map(item => ({ title: item.title, image: item.image, date: newsDate(item.date), paragraphs: item.body.split(/\n\s*\n/) })),
    visits: visits
      .filter(visit => String(visit.end) >= monthKey(cutoff))
      .toSorted((a, b) => String(b.start).localeCompare(String(a.start)))
      .map(visit => ({ name: visit.name, affiliation: visit.affiliation, dates: dates(visit) })),
  };
}

import fs from 'fs';
import yaml from 'js-yaml';

const surname = person => person.name.split(' ').at(-1);

// Dates are YYYY or YYYY-MM, so their strings sort chronologically; a missing date is ''.
const dateKey = date => String(date ?? '');

// A span's end is unknown if that end of any of its periods is.
const earliest = keys => keys.includes('') ? '' : keys.toSorted()[0];
const latest = keys => keys.includes('') ? '' : keys.toSorted().at(-1);

const year = key => Number(key.slice(0, 4));

function years({ start, end }) {
  const [from, to] = [start.slice(0, 4), end.slice(0, 4)];
  return from === to ? from : `${from}–${to}`;
}

// Joins periods into spans, a period joining the span before it if it starts no later than the year after that span ends.
function spans(periods) {
  const merged = [];
  for (const period of periods.toSorted((a, b) => a.end.localeCompare(b.end))) {
    const previous = merged.at(-1);
    if (previous && period.start && year(period.start) <= year(previous.end) + 1) {
      merged[merged.length - 1] = {
        start: earliest([previous.start, period.start]),
        end: latest([previous.end, period.end]),
      };
    } else {
      merged.push(period);
    }
  }
  return merged;
}

// One row for each person who is not a current member, listing the spans of their periods at CoACT.
function pastRows(periods, currentNames) {
  const periodsByName = new Map();
  for (const period of periods.filter(period => !currentNames.has(period.name))) {
    periodsByName.set(period.name, [...(periodsByName.get(period.name) ?? []), period]);
  }

  return [...periodsByName]
    .map(([name, own]) => ({
      name,
      url: own.find(period => period.url)?.url,
      spans: spans(own.map(period => ({ start: dateKey(period.start), end: dateKey(period.end) }))),
    }))
    .toSorted((a, b) => b.spans[0].start.localeCompare(a.spans[0].start))
    .map(row => ({ name: row.name, url: row.url, detail: row.spans.map(years).join(', ') }));
}

export async function load() {
  const people = yaml.load(fs.readFileSync('static/people.yaml').toString());
  const visits = yaml.load(fs.readFileSync('static/visitors.yaml').toString());
  const currentNames = new Set(people.current.map(person => person.name));

  return {
    // Staff keep their order in people.yaml.
    staff: people.current
      .filter(person => person.bio)
      .map(person => ({ ...person, paragraphs: person.bio.split(/\n\s*\n/) })),
    members: people.current
      .toSorted((a, b) => surname(a).localeCompare(surname(b)))
      .map(person => ({ name: person.name, url: person.url, detail: person.title })),
    alumni: pastRows(people.alumni, currentNames),
    visitors: pastRows(visits, currentNames),
  };
}

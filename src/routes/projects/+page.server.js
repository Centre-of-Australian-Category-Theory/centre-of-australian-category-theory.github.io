import fs from 'fs';
import yaml from 'js-yaml';

export async function load() {
  const projects = yaml.load(fs.readFileSync('static/projects.yaml').toString());
  const thisYear = new Date().getFullYear();
  projects.sort((a, b) => b.start - a.start);

  return {
    current: projects.filter(project => project.end >= thisYear),
    past: projects.filter(project => project.end < thisYear),
  };
}

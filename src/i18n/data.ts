import homeEn from '../data/home.json';
import careerEn from '../data/career.json';
import projectsEn from '../data/projects.json';
import techEn from '../data/tech.json';
import homeFr from '../data/fr/home.json';
import careerFr from '../data/fr/career.json';
import projectsFr from '../data/fr/projects.json';
import techFr from '../data/fr/tech.json';
import { mergeList, type Lang } from './index';

// Les fichiers fr/ ne contiennent que les textes traduits ; le reste (liens, technologies, images) vient de l'anglais.
export function getHome(lang: Lang) {
  return lang === 'fr' ? { ...homeEn, ...homeFr } : homeEn;
}

export function getCareer(lang: Lang) {
  return lang === 'fr' ? mergeList(careerEn, careerFr) : careerEn;
}

export function getProjects(lang: Lang) {
  return lang === 'fr' ? mergeList(projectsEn, projectsFr) : projectsEn;
}

export function getTech(lang: Lang) {
  if (lang !== 'fr') return techEn;
  return { ...techEn, categories: mergeList(techEn.categories, techFr.categories) };
}

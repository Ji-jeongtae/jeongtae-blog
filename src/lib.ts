import { getCollection } from 'astro:content';

export const SITE = {
  name: 'jeongtae',
  author: '지정태',
  description: '왜 그렇게 만들었는지 끝까지 설명할 수 있는 기획자, 지정태의 기록.',
  instagram: '', // TODO: 인스타 주소
  linkedin: '',  // TODO
  email: '',     // TODO
};

const live = ({ data }: { data: { draft?: boolean } }) => import.meta.env.DEV || !data.draft;
const byDate = (a: any, b: any) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf();

export const getWork = async () => (await getCollection('work', live)).sort(byDate);
export const getNotes = async () => (await getCollection('notes', live)).sort(byDate);
export const getProjects = async () =>
  (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);

export const fmtDate = (d: Date) =>
  `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`;
export const fmtShort = (d: Date) =>
  `${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;

// 한국어 기준 대략 분당 500자
export const readMin = (body = '') => Math.max(1, Math.round(body.replace(/\s+/g, '').length / 500));

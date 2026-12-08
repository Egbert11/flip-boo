export type K12StageId = 'primary' | 'middle' | 'high';
export type StageId = 'prek' | K12StageId;

export interface CatalogUnit {
  id: string;
  title: string;
  wordCount: number;
  file: string;
}

export interface CatalogGrade {
  id: string;
  label: string;
  units: CatalogUnit[];
}

export interface CatalogStage {
  id: K12StageId;
  title: string;
  subtitle: string;
  grades: CatalogGrade[];
}

export interface CatalogData {
  stages: CatalogStage[];
}

export interface K12WordItem {
  id: string;
  word: string;
  phonetic: string;
  pos: string;
  zh: string;
  example: string;
  audioUrl: string;
}

export interface K12UnitData {
  unitId: string;
  title: string;
  words: K12WordItem[];
}

let catalogCache: CatalogData | null = null;
const unitCache = new Map<string, K12UnitData>();

export async function fetchCatalog(): Promise<CatalogData> {
  if (catalogCache) return catalogCache;
  const res = await fetch('/vocab/catalog.json');
  if (!res.ok) {
    throw new Error('无法加载课程目录');
  }
  const data = (await res.json()) as CatalogData;
  catalogCache = data;
  return data;
}

export async function fetchUnit(fileUrl: string): Promise<K12UnitData> {
  const cached = unitCache.get(fileUrl);
  if (cached) return cached;
  const res = await fetch(fileUrl);
  if (!res.ok) {
    throw new Error(`无法加载单元词库: ${fileUrl}`);
  }
  const data = (await res.json()) as K12UnitData;
  unitCache.set(fileUrl, data);
  return data;
}

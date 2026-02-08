
export interface StationToiletData {
  line: string;
  name: string;
  pinyin: string;
  inside: string[];
  outside: string[];
  noToilet?: boolean;
}

export interface ReimbursementRecord {
  id: string;
  date: string; // YYYY-MM-DD
  origin: string;
  destination: string;
  amount: number;
}

export enum MainTabType {
  HOME = 'HOME',
  LINES = 'LINES',
  PROFILE = 'PROFILE'
}

export enum HomeSubTab {
  FARE = 'FARE',
  TOILET = 'TOILET'
}

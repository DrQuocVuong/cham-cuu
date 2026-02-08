
export type Stem = 'Giáp' | 'Ất' | 'Bính' | 'Đinh' | 'Mậu' | 'Kỷ' | 'Canh' | 'Tân' | 'Nhâm' | 'Quý';
export type Branch = 'Tý' | 'Sửu' | 'Dần' | 'Mão' | 'Thìn' | 'Tỵ' | 'Ngọ' | 'Mùi' | 'Thân' | 'Dậu' | 'Tuất' | 'Hợi';

export interface CanChi {
  stem: Stem;
  branch: Branch;
}

export interface LunarDate {
  day: number;
  month: number;
  year: number;
  isLeap: boolean;
  canChiYear: string;
  canChiMonth: string;
  canChiDay: string;
}

export interface AcupuncturePoint {
  name: string;
  meridian: string;
  type: 'Tỉnh' | 'Vinh' | 'Du' | 'Nguyên' | 'Kinh' | 'Hợp' | 'Nạp';
  element: string;
  location: string;
  indication: string;
  contraindication?: string;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  date: string;
  symptom: string;
  dayCanChi: CanChi;
  hourCanChi: CanChi;
  ziWuPoint: string;
  lingGuiPoint: string;
}

export interface CalculationResult {
  dateCanChi: CanChi;
  hourCanChi: CanChi;
  ziWuPoint?: AcupuncturePoint;
  lingGuiPoint?: AcupuncturePoint;
  isClosed?: boolean;
}

export type KumbhHub = 'haridwar' | 'nashik';

export interface SourcedFact<T> {
  value: T;
  source: string;
  verifiedOn: string; // ISO date YYYY-MM-DD
}

export interface NashikEvent {
  id: string;
  nameEn: string;
  nameHi: string;
  dateISO: string; // ISO date or datetime with +05:30 IST offset
  displayDateEn: string;
  displayDateHi: string;
  timeNoteEn: string;
  timeNoteHi: string;
  locationEn: string;
  locationHi: string;
  tradition?: 'Vaishnava' | 'Shaiva' | 'Both';
  isAmrutSnan: boolean;
  status: 'confirmed' | 'tentative';
  source: string;
  verifiedOn: string;
}

export interface NashikChangelogEntry {
  id: string;
  date: string; // ISO date YYYY-MM-DD
  whatChangedEn: string;
  whatChangedHi: string;
  source: string;
  sourceLabel: string;
}

export interface NashikCityMode {
  mode: 'train' | 'road' | 'air';
  summaryEn: string;
  summaryHi: string;
  detailsEn: string;
  detailsHi: string;
  source: string;
  verifiedOn: string;
}

export interface NashikCityFaq {
  id: string;
  questionEn: string;
  questionHi: string;
  answerEn: string;
  answerHi: string;
}

export interface NashikCityDayPlan {
  day: number;
  titleEn: string;
  titleHi: string;
  descEn: string;
  descHi: string;
}

export interface NashikCityData {
  slug: string;
  nameEn: string;
  nameHi: string;
  stateEn: string;
  stateHi: string;
  modes: NashikCityMode[] | null;
  journeyHours: {
    min: number;
    max: number;
    noteEn: string;
    noteHi: string;
    source: string;
    verifiedOn: string;
  } | null;
  boardingPoints: string[] | null;
  sampleItinerary: NashikCityDayPlan[] | null;
  costBand: {
    minInr: number;
    maxInr: number;
    assumptionsEn: string;
    assumptionsHi: string;
    source: string;
    verifiedOn: string;
  } | null;
  localFaqs: NashikCityFaq[] | null;
  verifiedOn: string | null;
}

export function isNashikCityIndexable(city: NashikCityData): boolean {
  return (
    city.modes !== null &&
    city.modes.length > 0 &&
    city.journeyHours !== null &&
    city.boardingPoints !== null &&
    city.boardingPoints.length > 0 &&
    city.sampleItinerary !== null &&
    city.sampleItinerary.length > 0 &&
    city.costBand !== null &&
    city.localFaqs !== null &&
    city.localFaqs.length >= 3 &&
    city.verifiedOn !== null
  );
}

export interface NashikPackageDayPlan {
  day: number;
  titleEn: string;
  titleHi: string;
  stayEn?: string;
  stayHi?: string;
  mealsEn?: string;
  mealsHi?: string;
  pointsEn: string[];
  pointsHi: string[];
}

export interface NashikPackage {
  id: string;
  slug: string;
  titleEn: string;
  titleHi: string;
  duration: string;
  routeEn: string;
  routeHi: string;
  badgeTextEn?: string;
  badgeTextHi?: string;
  categoryTagEn?: string;
  categoryTagHi?: string;
  /** Confirmed per-person starting price in INR, or null until confirmed by owner */
  priceInr: number | null;
  priceNoteEn: string;
  priceNoteHi: string;
  hotelCategoryEn: string;
  hotelCategoryHi: string;
  mealsEn: string;
  mealsHi: string;
  highlightsEn?: string[];
  highlightsHi?: string[];
  itinerary?: NashikPackageDayPlan[];
  inclusionsEn: string[];
  inclusionsHi: string[];
  exclusionsEn: string[];
  exclusionsHi: string[];
  pdfUrl: string | null;
  imageUrl: string;
  source: string;
  verifiedOn: string;
}

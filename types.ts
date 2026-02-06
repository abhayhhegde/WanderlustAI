
export interface ItineraryDay {
  day: string;
  activities: string[];
  food: string[];
}

export interface LocalDish {
  name: string;
  description: string;
}

export interface HiddenGem {
  name: string;
  description: string;
  humanTip: string;
  coordinates?: string; // e.g. "48.8584, 2.2945"
}

export interface Itinerary {
  title: string;
  summary: string;
  costEstimate: string;
  itinerary: ItineraryDay[];
  localDishes: LocalDish[];
  packingList: string[];
  hiddenGem: HiddenGem;
  weatherAdvice: string;
}

export interface SearchState {
  loading: boolean;
  error: string | null;
  itinerary: Itinerary | null;
}

export type BudgetType = 'Backpacker' | 'Value';

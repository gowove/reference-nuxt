// The countries API's answers (gowove/reference-tests, docs/page-spec.md).

export interface Flag {
  url: string;
  alt: string;
}

export interface CountrySummary {
  code: string;
  name: string;
  flag: Flag;
  region: string;
  area: number;
}

export interface CountryDetails extends CountrySummary {
  officialName: string;
  capital: string[];
  subregion: string | null;
  languages: string[];
  currencies: { code: string; name: string }[];
  borders: string[];
}

export const formatArea = (area: number): string => `${area.toLocaleString('en-US')} km²`;

export const regionPath = (region: string): string => `/regions/${region.toLowerCase()}`;

export const listOrNone = (items: string[]): string =>
  items.length > 0 ? items.join(', ') : 'None';

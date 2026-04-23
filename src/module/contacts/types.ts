export interface CardLocationProps {
  item: LocationItem;
}

export interface MapProps {
  address: string;
}

export type OfficeApi = {
  id: number;
  name: string;
  address: string;
  phone: string;
  email: string;
  working_hours: string;
  latitude: string;
  longitude: string;
  google_maps_url: string;
  distance: string;
};

export type LocationItem = {
  city: string;
  address: string;
  phone: string;
  email?: string;
  working_hours?: string;
  latitude?: number | null;
  longitude?: number | null;
};

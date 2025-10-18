export type RootStackParamList = {
  Auth: undefined;
  CreateCircle: undefined;
  SelectInterests: undefined;
  SelectLocations: undefined;
  Home: undefined;
};

export interface Circle {
  id: string;
  name: string;
  members: string[];
}

export interface Interest {
  id: string;
  text: string;
  category?: string;
}

export interface Location {
  id: string;
  name: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

export interface Event {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  date: string;
  imageUrl?: string;
}

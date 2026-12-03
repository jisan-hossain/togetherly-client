export type Event = {
  _id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  capacity: number | null;
  imageUrl?: string | null;
  category?: string | null;
  creatorId: string;
  creatorEmail?: string;
  createdAt?: string;
};

export type EventPayload = {
  title: string;
  description: string;
  date: string;
  location: string;
  capacity?: number;
  imageUrl?: string;
  category?: string;
};

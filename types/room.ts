import { ObjectId } from "mongodb";

export type Room = {
  _id: ObjectId | string;
  type: string;
  name: string;
  pricePerNight?: number;
  size?: string;                 
  images?: string[];             
  amenities?: string[];
  description?: string;
  rating?: number;               
  createdAt?: string | Date | null;
  updatedAt?: string | Date | null;
};

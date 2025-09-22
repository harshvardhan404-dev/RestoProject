export interface BookingRequest {
  id?: number;            // json-server autoincrement
  user_id: number;
  rest_id: number;
  date: string;
  time: string;

  /** current field */
  headCount: number;
image?: string; 
  restaurantName: string;

  /** legacy support for old db.json rows */
  people?: number;
}

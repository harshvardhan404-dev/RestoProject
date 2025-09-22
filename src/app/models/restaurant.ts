export interface Restaurant {
  id: number;
  name: string;
  address: string;
  cuisine: string;
  openingTime: string;   // new
  closingTime: string;  
  noOfTables: number;
}
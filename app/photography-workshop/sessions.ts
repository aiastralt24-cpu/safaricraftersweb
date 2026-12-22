/**
 * Add confirmed workshop sessions here. `productHandle` must be the handle of
 * a published Shopify product with the correct price and tracked seat stock.
 * The page falls back to an interest enquiry until a product is configured.
 */
export type WorkshopSession={
  id:string;
  city:string;
  dates:string;
  instructor:string;
  price:number;
  capacity:number;
  venue?:string;
  productHandle:string;
};

export const ahmedabadSession:WorkshopSession={
  id:"ahmedabad-2027-01-16",
  city:"Ahmedabad",
  dates:"16–17 January 2027",
  instructor:"Trikansh Sharma",
  price:8999,
  capacity:30,
  productHandle:"photography-seminar-ahmedabad-january-2027",
};

export const workshopSessions:WorkshopSession[]=[ahmedabadSession];

export function formatFee(amount:number){
  return `₹${amount.toLocaleString("en-IN")} including GST`;
}

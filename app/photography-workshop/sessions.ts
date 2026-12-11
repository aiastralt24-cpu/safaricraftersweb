/**
 * Add confirmed workshop sessions here. `shopifyHandle` must be the handle of
 * a published Shopify product with the correct price and tracked seat stock.
 * The page falls back to an interest enquiry until a session is configured.
 */
export type WorkshopSession={
  id:string;
  city:string;
  dates:string;
  venue:string;
  productHandle?:string;
};

export const workshopSessions:WorkshopSession[]=[];

const configuredStoreDomain=process.env.SHOPIFY_STORE_DOMAIN??"m3fpxb-r1.myshopify.com";
const storeDomain=/^[a-z0-9][a-z0-9.-]*$/i.test(configuredStoreDomain)?configuredStoreDomain:"m3fpxb-r1.myshopify.com";

export function shopifyWorkshopProductUrl(handle:string){
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(handle))return undefined;
  return `https://${storeDomain}/products/${handle}`;
}

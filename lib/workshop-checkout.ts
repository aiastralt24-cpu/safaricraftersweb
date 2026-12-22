import {shopifyRequest} from "./shopify-storefront.ts";
import type {WorkshopSession} from "../app/photography-workshop/sessions.ts";

type Money = {amount:string; currencyCode:string};
type Seat = {
  id:string;
  availableForSale:boolean;
  currentlyNotInStock:boolean;
  requiresShipping:boolean;
  taxable:boolean;
  price:Money;
};

export async function workshopAvailability(session:WorkshopSession) {
  const {product} = await shopifyRequest<{product:null | {variants:{nodes:Seat[]}}}>(`
    query Workshop($handle:String!) @inContext(country: IN) {
      product(handle:$handle) {
        variants(first:2) { nodes {
          id availableForSale currentlyNotInStock requiresShipping taxable
          price { amount currencyCode }
        } }
      }
    }`, {handle:session.productHandle});
  const variants = product?.variants.nodes;
  const seat = variants?.[0];
  if (!seat || variants.length !== 1 || seat.requiresShipping || !seat.taxable ||
      seat.price.currencyCode !== "INR" || Number(seat.price.amount) !== session.price) {
    return {status:"unavailable"} as const;
  }
  if (!seat.availableForSale || seat.currentlyNotInStock) return {status:"sold-out"} as const;
  return {status:"open", variantId:seat.id} as const;
}

type Checkout = {
  cartCreate:{
    cart:null | {checkoutUrl:string; totalQuantity:number; cost:{totalAmount:Money}};
    userErrors:unknown[];
    warnings:unknown[];
  }
};

export async function workshopCheckout(session:WorkshopSession, quantity:number) {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > session.capacity) return null;
  const seat = await workshopAvailability(session);
  if (seat.status !== "open") return null;
  const {cartCreate} = await shopifyRequest<Checkout>(`
    mutation WorkshopCheckout($input:CartInput!) {
      cartCreate(input:$input) {
        cart { checkoutUrl totalQuantity cost { totalAmount { amount currencyCode } } }
        userErrors { message }
        warnings { code }
      }
    }`, {input:{buyerIdentity:{countryCode:"IN"},lines:[{merchandiseId:seat.variantId, quantity}]}});
  const {cart, userErrors, warnings} = cartCreate;
  // Shopify may reduce a requested quantity when only a few seats remain.
  if (!cart || warnings.length || userErrors.length || cart.totalQuantity !== quantity ||
      cart.cost.totalAmount.currencyCode !== "INR" ||
      Number(cart.cost.totalAmount.amount) !== session.price * quantity) return null;
  return cart.checkoutUrl;
}

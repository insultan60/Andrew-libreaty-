import type { ComponentType } from "react";
import { slugify, TITLES } from "../posts";
import TipsForShowingYourHouse, { FAQS as TIPS_FAQS } from "./tips-for-showing-your-house";
import TipsToSellYourHomeInTheFall, { FAQS as FALL_FAQS } from "./tips-to-sell-your-home-in-the-fall";
import SellingAHouseAsIsInCalifornia, { FAQS as AS_IS_FAQS } from "./selling-a-house-as-is-in-california";
import HowToBuyADuplexInLosAngeles, { FAQS as DUPLEX_FAQS } from "./how-to-buy-a-duplex-in-los-angeles";
import MostAffordablePlacesToLiveInLosAngeles, { FAQS as AFFORDABLE_FAQS } from "./most-affordable-places-to-live-in-los-angeles";
import StudioCityVsShermanOaks, { FAQS as STUDIO_SHERMAN_FAQS } from "./studio-city-vs-sherman-oaks";
import ProsAndConsOfRentingVsBuyingAHouse, { FAQS as RENT_VS_BUY_FAQS } from "./pros-and-cons-of-renting-vs-buying-a-house";
import SellingAHouseInLosAngeles, { FAQS as SELL_LA_FAQS } from "./selling-a-house-in-los-angeles";
import HouseHackingInLosAngeles, { FAQS as HOUSE_HACK_FAQS } from "./house-hacking-in-los-angeles";
import HowToNegotiateAHousePriceInLosAngeles, { FAQS as NEGOTIATE_FAQS } from "./how-to-negotiate-a-house-price-in-los-angeles";
import CanIBuyAHouseInLosAngeles, { FAQS as CAN_I_BUY_FAQS } from "./can-i-buy-a-house-in-los-angeles";
import HowToBuyAHouseInLosAngeles, { FAQS as BUY_LA_FAQS } from "./how-to-buy-a-house-in-los-angeles";
import HowToNegotiateAfterHomeInspectionInCalifornia, { FAQS as INSPECTION_FAQS } from "./how-to-negotiate-after-home-inspection-in-california";
import RealEstateNegotiationTipsForBuyers, { FAQS as NEGOTIATION_TIPS_FAQS } from "./real-estate-negotiation-tips-for-buyers";
import BuyingACondoInLosAngeles, { FAQS as CONDO_FAQS } from "./buying-a-condo-in-los-angeles";
import TopRealEstateAgentsInStudioCity, { FAQS as TOP_AGENTS_SC_FAQS } from "./top-real-estate-agents-in-studio-city";
import PropertyForSaleInStudioCityCa, { FAQS as PROPERTY_SC_FAQS } from "./property-for-sale-in-studio-city-ca";
import BestRestaurantsInStudioCity, { FAQS as RESTAURANTS_SC_FAQS } from "./best-restaurants-in-studio-city";
import HowToSellYourHouseInStudioCity, { FAQS as SELL_SC_FAQS } from "./how-to-sell-your-house-in-studio-city";
import AduStudioCityRulesCostsResaleValue, { FAQS as ADU_SC_FAQS } from "./adu-studio-city-rules-costs-resale-value";
import RoomAdditionStudioCity, { FAQS as ROOM_ADDITION_SC_FAQS } from "./room-addition-studio-city";
import StudioCityCaZipCode, { FAQS as ZIP_SC_FAQS } from "./studio-city-ca-zip-code";
import SilverTriangleStudioCity, { FAQS as SILVER_TRIANGLE_FAQS } from "./silver-triangle-studio-city";
import VenturaBlvdStudioCityNorthVsSouth, { FAQS as VENTURA_NS_FAQS } from "./ventura-blvd-studio-city-north-vs-south";

/**
 * Slug -> article body.
 *
 * app/blog/[slug]/page.tsx renders whatever it finds here and falls back to the
 * "Coming Soon" stub when a slug is absent, so adding a post is: write the body
 * component, add the post to ../posts, add one line here.
 *
 * Keys come from slugify(TITLES.x) rather than literal strings so that renaming
 * an article in ../posts follows through to its body instead of quietly
 * orphaning it and reverting the page to a stub.
 */
export const BODIES: Record<string, ComponentType> = {
  [slugify(TITLES.tipsForShowing)]: TipsForShowingYourHouse,
  [slugify(TITLES.sellInFall)]: TipsToSellYourHomeInTheFall,
  [slugify(TITLES.sellAsIs)]: SellingAHouseAsIsInCalifornia,
  [slugify(TITLES.buyDuplexLA)]: HowToBuyADuplexInLosAngeles,
  [slugify(TITLES.affordableLA)]: MostAffordablePlacesToLiveInLosAngeles,
  [slugify(TITLES.studioCityVsShermanOaks)]: StudioCityVsShermanOaks,
  [slugify(TITLES.rentVsBuy)]: ProsAndConsOfRentingVsBuyingAHouse,
  [slugify(TITLES.sellLA)]: SellingAHouseInLosAngeles,
  [slugify(TITLES.houseHackLA)]: HouseHackingInLosAngeles,
  [slugify(TITLES.negotiateLA)]: HowToNegotiateAHousePriceInLosAngeles,
  [slugify(TITLES.canIBuyLA)]: CanIBuyAHouseInLosAngeles,
  [slugify(TITLES.buyLA)]: HowToBuyAHouseInLosAngeles,
  [slugify(TITLES.negotiateInspection)]: HowToNegotiateAfterHomeInspectionInCalifornia,
  [slugify(TITLES.negotiationTipsBuyers)]: RealEstateNegotiationTipsForBuyers,
  [slugify(TITLES.buyCondoLA)]: BuyingACondoInLosAngeles,
  [slugify(TITLES.topAgentsStudioCity)]: TopRealEstateAgentsInStudioCity,
  [slugify(TITLES.propertyStudioCity)]: PropertyForSaleInStudioCityCa,
  [slugify(TITLES.sellStudioCity)]: HowToSellYourHouseInStudioCity,
  [slugify(TITLES.aduStudioCity)]: AduStudioCityRulesCostsResaleValue,
  [slugify(TITLES.restaurantsStudioCity)]: BestRestaurantsInStudioCity,
  [slugify(TITLES.roomAdditionStudioCity)]: RoomAdditionStudioCity,
  [slugify(TITLES.zipStudioCity)]: StudioCityCaZipCode,
  [slugify(TITLES.silverTriangle)]: SilverTriangleStudioCity,
  [slugify(TITLES.venturaNorthSouth)]: VenturaBlvdStudioCityNorthVsSouth,
};

/**
 * Slug -> FAQ items, for posts that carry an FAQ section.
 *
 * The page emits these as FAQPage structured data. The same array is rendered
 * as visible copy inside the body component: Google treats schema whose answers
 * do not appear on the page as a violation, not merely a missed rich result,
 * so the two must come from one place.
 */
export const FAQS_BY_SLUG: Record<string, { q: string; a: string }[]> = {
  [slugify(TITLES.tipsForShowing)]: TIPS_FAQS,
  [slugify(TITLES.sellInFall)]: FALL_FAQS,
  [slugify(TITLES.sellAsIs)]: AS_IS_FAQS,
  [slugify(TITLES.buyDuplexLA)]: DUPLEX_FAQS,
  [slugify(TITLES.affordableLA)]: AFFORDABLE_FAQS,
  [slugify(TITLES.studioCityVsShermanOaks)]: STUDIO_SHERMAN_FAQS,
  [slugify(TITLES.rentVsBuy)]: RENT_VS_BUY_FAQS,
  [slugify(TITLES.sellLA)]: SELL_LA_FAQS,
  [slugify(TITLES.houseHackLA)]: HOUSE_HACK_FAQS,
  [slugify(TITLES.negotiateLA)]: NEGOTIATE_FAQS,
  [slugify(TITLES.canIBuyLA)]: CAN_I_BUY_FAQS,
  [slugify(TITLES.buyLA)]: BUY_LA_FAQS,
  [slugify(TITLES.negotiateInspection)]: INSPECTION_FAQS,
  [slugify(TITLES.negotiationTipsBuyers)]: NEGOTIATION_TIPS_FAQS,
  [slugify(TITLES.buyCondoLA)]: CONDO_FAQS,
  [slugify(TITLES.topAgentsStudioCity)]: TOP_AGENTS_SC_FAQS,
  [slugify(TITLES.propertyStudioCity)]: PROPERTY_SC_FAQS,
  [slugify(TITLES.sellStudioCity)]: SELL_SC_FAQS,
  [slugify(TITLES.aduStudioCity)]: ADU_SC_FAQS,
  [slugify(TITLES.restaurantsStudioCity)]: RESTAURANTS_SC_FAQS,
  [slugify(TITLES.roomAdditionStudioCity)]: ROOM_ADDITION_SC_FAQS,
  [slugify(TITLES.zipStudioCity)]: ZIP_SC_FAQS,
  [slugify(TITLES.silverTriangle)]: SILVER_TRIANGLE_FAQS,
  [slugify(TITLES.venturaNorthSouth)]: VENTURA_NS_FAQS,
};

/**
 * Whether a post has an authored body, as opposed to rendering the stub.
 *
 * This is the single source of truth for two SEO decisions that have to agree:
 * the stubs carry `noindex, follow` in app/blog/[slug]/page.tsx, and they are
 * left out of app/sitemap.ts. A stub has no content to rank, so indexing it
 * only puts a thin, near-duplicate page in front of Google; `follow` keeps the
 * crawl path through to the posts that do have content.
 *
 * Deriving it from BODIES means a post becomes indexable and sitemapped by the
 * act of being written, with nothing else to remember to flip.
 */
export const isPublished = (slug: string): boolean =>
  Object.prototype.hasOwnProperty.call(BODIES, slug);

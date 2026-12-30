import { type SchemaTypeDefinition } from "sanity";

import { customerReview } from "./customerReview";
import { eventFeature } from "./eventFeature";
import { exploreSpot } from "./exploreSpot";
import { gioiThieuPage } from "./gioiThieuPage";
import { homePage } from "./homePage";
import { homestayPage } from "./homestayPage";
import { nhaHangPage } from "./nhaHangPage";
import { priceListCategory } from "./priceListCategory";
import { priceListItem } from "./priceListItem";
import { season } from "./season";
import { spaPage } from "./spaPage";
import { spaService } from "./spaService";
import { staffMember } from "./staffMember";
import { storyBlock } from "./storyBlock";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    homePage,
    homestayPage,
    nhaHangPage,
    spaPage,
    gioiThieuPage,
    season,
    eventFeature,
    spaService,
    priceListItem,
    priceListCategory,
    exploreSpot,
    storyBlock,
    staffMember,
    customerReview,
  ],
};

import { eka } from "./eka";
import { concierge } from "./concierge";
import { indiehost } from "./indiehost";
import { parcelaJa } from "./parcela-ja";
import { mobileodt } from "./mobileodt";
import { wixPayments } from "./wix-payments";

/** In reading order: each case study links to the next one, and the last links to the first.
    Matches the order on the home page. */
export const caseStudies = [eka, indiehost, parcelaJa, concierge, mobileodt, wixPayments];

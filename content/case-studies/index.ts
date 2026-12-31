import { eka } from "./eka";
import { concierge } from "./concierge";
import { parcelaJa } from "./parcela-ja";
import { mobileodt } from "./mobileodt";
import { wixPayments } from "./wix-payments";

/** In reading order: each case study links to the next one, and the last links to the first.
    Matches the order on the home page.
    IndieHost Builder is hidden for now: to show it again, add it back here and on the home page,
    and remove its redirect in next.config.ts. */
export const caseStudies = [eka, parcelaJa, concierge, mobileodt, wixPayments];

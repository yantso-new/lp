import { Screenshot } from "@/components/portfolio/screenshot";
import type { CaseStudy } from "./types";

export const wixPayments: CaseStudy = {
  slug: "wix-payments",
  name: "Wix Payments",
  title: "From a new store to a first payment",
  summary: "Helping merchants start taking payments, in the first version of Wix Payments.",
  role: "Lead UX designer, 2016 to 2017",
  facts: [
    ["Role", "Lead UX designer, Payments"],
    ["When", "2016 to 2017"],
    ["Product", "Merchant dashboard"],
    ["My part", "Payments onboarding"],
  ],
  body: (
    <>
      <figure>
        <div className="frame screen lead-frame">
          <Screenshot
            priority
            name="wix-choose"
            alt="Screen where a merchant chooses how customers can pay"
          />
        </div>
      </figure>
      <div className="text">
        <h2>The problem</h2>
        <div className="copy">
          <p>
            A store that cannot take money is not open yet. Setting up payments meant comparing providers,
            fees and card types that most small merchants had never had to think about.
          </p>
          <p>
            Wix Payments was the company’s first payment product of its own. I led UX for the first version
            and owned the onboarding.
          </p>
        </div>
      </div>
      <div className="text tight">
        <h2>How the setup works</h2>
        <div className="decisions">
          <div>
            <h3>Start from the country</h3>
            <p>
              The merchant’s location decides which payment methods are offered, so nobody chooses from
              options they cannot use.
            </p>
          </div>
          <div>
            <h3>Ask about customers, not providers</h3>
            <p>
              The first question is how customers should be able to pay. Wix then connects the providers that
              support it.
            </p>
          </div>
          <div>
            <h3>Keep the comparison for those who want it</h3>
            <p>
              Merchants who care about fees and supported cards can open the full list and choose for
              themselves.
            </p>
          </div>
          <div>
            <h3>Show what is live</h3>
            <p>Afterwards, each method shows whether it is active at checkout and what is left to finish.</p>
          </div>
        </div>
      </div>
      <div className="two-up">
        <figure>
          <div className="frame screen">
            <Screenshot name="wix-providers" alt="List of payment providers with fees and supported cards" />
          </div>
          <figcaption>Fees and supported cards side by side.</figcaption>
        </figure>
        <figure>
          <div className="frame screen">
            <Screenshot name="wix-methods" alt="Connected payment methods with their status" />
          </div>
          <figcaption>Connected methods and their status at checkout.</figcaption>
        </figure>
      </div>
      <div className="text">
        <h2>Also at Wix</h2>
        <div className="copy">
          <p>
            I worked on tools that help merchants bring customers back: coupons, Facebook ads and email
            campaigns. I also designed for Wix CRM, covering contacts and invoices.
          </p>
        </div>
      </div>
      <div className="two-up">
        <figure>
          <div className="frame screen">
            <Screenshot name="wix-coupons" alt="Coupons shown as coloured cards" />
          </div>
          <figcaption>Coupons in Wix Stores.</figcaption>
        </figure>
        <figure>
          <div className="frame screen">
            <Screenshot name="wix-ads" alt="Facebook ad campaign results in Wix Stores" />
          </div>
          <figcaption>Facebook ads, run from the store.</figcaption>
        </figure>
      </div>
    </>
  ),
};

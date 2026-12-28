import { Screenshot } from "@/components/portfolio/screenshot";
import type { CaseStudy } from "./types";

export const parcelaJa: CaseStudy = {
  slug: "parcela-ja",
  name: "Parcela Já",
  title: "Paying in instalments, with a queue behind you",
  summary: "Paying in instalments at a shop counter, from identity check to receipt.",
  role: "Sole product designer",
  facts: [
    ["Role", "Sole product designer"],
    ["Worked with", "Product manager, project leader, development team in Ukraine"],
    ["Product", "iOS and Android app"],
    ["Field", "Fintech, Portugal"],
  ],
  body: (
    <>
      <figure>
        <div className="frame phones lead-frame">
          <Screenshot
            priority
            name="pj-home"
            className="phone"
            alt="Home screen with search, categories and nearby stores"
            sizes="320px"
          />
          <Screenshot name="pj-id" className="phone" alt="Identity check introduction" sizes="320px" />
          <Screenshot
            name="pj-wallet"
            className="phone"
            alt="Transactions in progress and completed"
            sizes="320px"
          />
        </div>
      </figure>
      <div className="text">
        <h2>The problem</h2>
        <div className="copy">
          <p>
            Parcela Já lets people split a purchase into up to six monthly payments with no interest. The app
            had to carry all of it: signing up, proving who you are, finding a store and paying at the till.
          </p>
          <p>
            Those moments pull against each other. An identity check needs care and trust. A payment at a
            counter needs to be over in seconds.
          </p>
        </div>
      </div>
      <div className="text tight">
        <h2>What I decided</h2>
        <div className="decisions">
          <div>
            <h3>Finding stores comes before paying in them</h3>
            <p>
              The product manager, the project leader and I split the product into two phases. People could
              find participating stores first. Payment followed once there were stores to pay in.
            </p>
          </div>
          <div>
            <h3>Three routes to the same payment</h3>
            <p>
              New customers, returning customers without the app, and returning app users each get their own
              path at the till, with only the steps they need.
            </p>
          </div>
          <div>
            <h3>A calm wrapper around the identity check</h3>
            <p>
              Another company’s service scans the card and checks the face. I designed everything around it:
              why we ask, how long it takes, and what happens next.
            </p>
          </div>
          <div>
            <h3>A wallet that answers one question</h3>
            <p>
              What do I owe, and when? We left other features out of the first version so that payments, dates
              and history stayed clear.
            </p>
          </div>
          <div>
            <h3>Expo and NucleusUI</h3>
            <p>
              I recommended the framework and chose the component library, so that what I designed was
              practical for a remote team to build on both platforms.
            </p>
          </div>
        </div>
      </div>
      <figure>
        <ol className="steps">
          <li>
            <b>Amount</b>
            <span>The shop enters the price</span>
          </li>
          <li>
            <b>QR code</b>
            <span>The customer scans at the till</span>
          </li>
          <li>
            <b>Processing</b>
            <span>Till and wallet stay in step</span>
          </li>
          <li>
            <b>Approved</b>
            <span>Receipt on the phone</span>
          </li>
        </ol>
        <figcaption>The payment in store, cut to four steps.</figcaption>
      </figure>
      <div className="text">
        <h2>Getting it built</h2>
        <div className="copy">
          <p>
            I mapped every journey before drawing screens, including the empty and error states. The
            developers worked from detailed Figma specs tied to the component library, and I reviewed the
            build with them through to production.
          </p>
          <p>
            What I took from it: in a money app, trust is earned one screen at a time, and the wording does as
            much of that work as the layout.
          </p>
        </div>
      </div>
    </>
  ),
};

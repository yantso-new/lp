import Link from "next/link";
import { Screenshot } from "@/components/portfolio/screenshot";
import { SiteLink, WorkLink } from "@/components/portfolio/work-link";
import "./home.css";

const siteUrl = "https://www.yantso.com";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: "Yaniv Tsoref",
  url: siteUrl,
  jobTitle: ["Product manager", "Product designer", "AI-assisted builder"],
  email: "hello@yantso.com",
  address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "PT" },
  sameAs: ["https://www.linkedin.com/in/yanivtsoref/"],
};

export default function Home() {
  return (
    <main className="home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <div className="hero">
        <div className="hero-text">
          <h1>
            I’m Yaniv Tsoref.
            <br />I plan, design and build digital products.
          </h1>
          <div className="hero-side">
            <p>
              18 years in product design, including payments at Wix and AI health tools at MobileODT and
              Diagnostic Robotics. Available now, remote from Portugal:{" "}
              <span className="whitespace-nowrap">full-time</span>, part-time or contract.
            </p>
            <p className="links">
              <a href="#work">See the work</a>
              <a href="mailto:hello@yantso.com">hello@yantso.com</a>
            </p>
          </div>
        </div>
        <ul className="shelf">
          <li className="tint-evervida">
            <a href="https://www.evervida.eu/" target="_blank" rel="noopener">
              Evervida<span className="sr-only"> (opens in a new tab)</span>
              <Screenshot priority name="ev-product" alt="" sizes="(max-width: 760px) 34vw, 260px" />
            </a>
          </li>
          <li className="tint-eka">
            <Link href="/work/eka">
              Eka
              <Screenshot priority name="eka-door" alt="" sizes="(max-width: 760px) 34vw, 260px" />
            </Link>
          </li>
          <li className="tint-indiehost">
            <Link href="/work/indiehost">
              IndieHost Builder
              <Screenshot name="ih-coastal" alt="" sizes="800px" />
            </Link>
          </li>
          <li className="tint-parcela-ja">
            <Link href="/work/parcela-ja">
              Parcela Já
              <Screenshot priority name="pj-home" alt="" sizes="(max-width: 760px) 34vw, 260px" />
            </Link>
          </li>
          <li className="tint-mobileodt">
            <Link href="/work/mobileodt">
              MobileODT
              <Screenshot name="eva" alt="" sizes="320px" />
            </Link>
          </li>
        </ul>
      </div>
      <section id="work">
        <h2>Recent work</h2>
        <div className="projects">
          <SiteLink
            id="evervida"
            href="https://www.evervida.eu/"
            name="Evervida"
            role="My own business: product, design and build, 2026"
            summary="An online store for sustainable furniture, in English and Portuguese."
          >
            <div className="tile window-phone tint-evervida">
              <Screenshot
                className="window"
                name="ev-home"
                alt="Evervida home page: a black wood coffee table in a warm living room"
                sizes="(max-width: 760px) 90vw, 1100px"
              />
              <Screenshot
                className="phone"
                name="ev-list"
                alt="Evervida product list on a phone, with photos and prices"
                sizes="300px"
              />
            </div>
          </SiteLink>
          <WorkLink slug="eka">
            <div className="tile pair tint-eka">
              <Screenshot
                className="phone"
                name="eka-door"
                alt="Class list with no signal: three people checked in, two waiting to send"
                sizes="300px"
              />
              <Screenshot
                className="phone"
                name="eka-date"
                alt="New class form with Tuesday and 18:00 chosen"
                sizes="300px"
              />
            </div>
          </WorkLink>
          <WorkLink slug="indiehost">
            <div className="tile windows tint-indiehost">
              <Screenshot
                className="window"
                name="ih-landing"
                alt="Start page with one field: paste your Airbnb link"
                sizes="(max-width: 760px) 80vw, 640px"
              />
              <Screenshot
                className="window"
                name="ih-coastal"
                alt="A rental website made with IndieHost Builder"
                sizes="(max-width: 760px) 70vw, 560px"
              />
            </div>
          </WorkLink>
          <WorkLink slug="parcela-ja">
            <div className="tile trio tint-parcela-ja">
              <Screenshot className="phone" name="pj-id" alt="Identity check introduction" sizes="260px" />
              <Screenshot
                className="phone"
                name="pj-home"
                alt="Home screen with search, categories and nearby stores"
                sizes="340px"
              />
              <Screenshot
                className="phone"
                name="pj-wallet"
                alt="Transactions in progress and completed"
                sizes="260px"
              />
            </div>
          </WorkLink>
          <WorkLink slug="concierge">
            <div className="tile pair tint-concierge">
              <Screenshot
                className="phone"
                name="con-before"
                alt="Guest home before check-in, later stages locked"
                sizes="300px"
              />
              <Screenshot
                className="phone"
                name="con-qa"
                alt="A common question about parking, opened to show the answer"
                sizes="300px"
              />
            </div>
          </WorkLink>
          <SiteLink
            id="eco-dome"
            href="https://ecodome.indiehost.dev/"
            name="Romantic Eco Dome"
            role="My own rental: design and build"
            summary="A direct booking website for an off-grid stay in the Algarve."
          >
            <div className="tile single-window tint-eco-dome">
              <Screenshot
                className="window"
                name="eco-dome"
                alt="Eco Dome home page: the dome at dusk with a date and guest picker"
                sizes="(max-width: 760px) 90vw, 760px"
              />
            </div>
          </SiteLink>
        </div>
      </section>
      <section>
        <h2>Earlier work</h2>
        <div className="projects">
          <WorkLink slug="mobileodt">
            <div className="tile handheld tint-mobileodt">
              <Screenshot
                name="eva"
                alt="Handheld MobileODT device with the captured images screen, clinical image blurred"
                sizes="400px"
              />
            </div>
          </WorkLink>
          <WorkLink slug="wix-payments">
            <div className="tile single-window tint-wix-payments">
              <Screenshot
                className="window"
                name="wix-choose"
                alt="Screen where a merchant chooses how customers can pay"
                sizes="(max-width: 760px) 90vw, 760px"
              />
            </div>
          </WorkLink>
        </div>
      </section>
      <section>
        <h2>More work</h2>
        <div className="more-work">
          <div>
            <div className="tile cover">
              <Screenshot
                name="nanit"
                alt="Nanit camera beside its app, on the step for choosing a stand"
                sizes="(max-width: 760px) 100vw, 640px"
              />
            </div>
            <h3>Nanit</h3>
            <p>Onboarding, setup and connection troubleshooting for an AI baby monitor.</p>
          </div>
          <div>
            <div className="tile one tint-fk">
              <Screenshot
                className="phone"
                name="fk"
                alt="Family Keeper screen for adding a child’s year of birth"
                sizes="240px"
              />
            </div>
            <h3>Family Keeper, Cybereason</h3>
            <p>iOS app for keeping children safe online.</p>
          </div>
          <div>
            <div className="tile bleed tint-hyper">
              <Screenshot
                className="window"
                name="hyper"
                alt="HyperAd list of generated ad scripts"
                sizes="(max-width: 760px) 130vw, 700px"
              />
            </div>
            <h3>HyperAd</h3>
            <p>A web app that writes ad scripts with AI.</p>
          </div>
        </div>
      </section>
      <section id="experience" className="columns">
        <h2>Experience</h2>
        <dl className="experience">
          <div>
            <dt>Freelance</dt>
            <dd>Product design lead and design engineer</dd>
            <dd className="years">2014–now</dd>
          </div>
          <div>
            <dt>Oinc</dt>
            <dd>Lead product designer, Web3</dd>
            <dd className="years">2023–2024</dd>
          </div>
          <div>
            <dt>Diagnostic Robotics</dt>
            <dd>Senior product designer, AI healthcare</dd>
            <dd className="years">2020–2022</dd>
          </div>
          <div>
            <dt>MobileODT</dt>
            <dd>Lead product designer, medical imaging</dd>
            <dd className="years">2018–2019</dd>
          </div>
          <div>
            <dt>Nanit</dt>
            <dd>Senior product designer, connected devices</dd>
            <dd className="years">2017–2018</dd>
          </div>
          <div>
            <dt>Wix</dt>
            <dd>Lead UX designer, Payments. Senior UX designer, Stores and CRM</dd>
            <dd className="years">2016–2017</dd>
          </div>
          <div>
            <dt>Ted Arison Family Foundation</dt>
            <dd>Lead product designer</dd>
            <dd className="years">2013–2014</dd>
          </div>
          <div>
            <dt>Basch Interactive, 888, Nana10</dt>
            <dd>Interaction and product design</dd>
            <dd className="years">2008–2013</dd>
          </div>
        </dl>
      </section>
      <section>
        <div className="columns">
          <h2>Where I fit in a team</h2>
          <p className="roles-intro">
            I can take any one of these roles, or all three, depending on what the team needs. I understand
            how the parts of a product fit together, so I can decide what to make, design it and get it
            working with AI coding tools.
          </p>
        </div>
        <dl className="roles">
          <div>
            <dt>Product manager</dt>
            <dd>
              I set the scope and decide what can wait. For Eka, I cut the first pilot to classes, check-ins
              and money owed, and left bookings and card payments for later.
            </dd>
          </div>
          <div>
            <dt>Product designer</dt>
            <dd>
              I design flows, screens and every state in between, for web, mobile and medical devices. Much of
              my work has been in payments and health.
            </dd>
          </div>
          <div>
            <dt>AI-assisted builder</dt>
            <dd>
              I turn designs into working products with AI coding tools. I know the stack well enough to
              choose it, question it and check the result.
            </dd>
          </div>
        </dl>
      </section>
      <section className="columns about">
        <Screenshot name="yaniv" alt="Portrait of Yaniv Tsoref" sizes="384px" />
        <div>
          <p className="statement">
            Design goes faster when I help decide how the product gets built.
          </p>
          <p className="bio">
            I live in Lagos, Portugal, and work in English and Hebrew. I build with React, Next.js and AI
            coding tools. I have mentored designers at Designlab since 2019 and been in the Toptal network
            since 2022.
          </p>
        </div>
      </section>
    </main>
  );
}

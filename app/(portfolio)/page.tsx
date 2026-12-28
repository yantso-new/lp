import { Screenshot } from "@/components/portfolio/screenshot";
import { WorkLink } from "@/components/portfolio/work-link";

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
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <div className="hero">
        <h1>Product manager, designer and builder.</h1>
        <p className="intro-main">
          I can take any one of these roles, or all three, depending on what the team needs. I understand how
          the parts of a product fit together, so I can decide what to make, design it and get it working with
          AI coding tools.
        </p>
        <p className="intro-side">
          18 years in product design, including payments at Wix and AI health tools at MobileODT and
          Diagnostic Robotics. Available now, remote from Portugal: full-time, part-time or contract.
        </p>
      </div>
      <div id="work" className="section">
        <h2>Recent work</h2>
        <div className="work-grid">
          <WorkLink slug="eka">
            <span className="tile phones">
              <Screenshot
                priority
                name="eka-door"
                alt="Class list with no signal: three people checked in, two waiting to send"
                sizes="320px"
              />
              <Screenshot name="eka-date" alt="New class form with Tuesday and 18:00 chosen" sizes="320px" />
              <Screenshot name="eka-paid" alt="Settle up sheet with everyone paid" sizes="320px" />
            </span>
          </WorkLink>
          <WorkLink slug="concierge">
            <span className="tile pair-phones">
              <Screenshot
                name="con-locked"
                alt="Guest home before check-in, later stages locked"
                sizes="320px"
              />
              <Screenshot
                name="con-verify"
                alt="Checking a guest’s details against an existing stay"
                sizes="320px"
              />
            </span>
          </WorkLink>
          <WorkLink slug="indiehost">
            <span className="tile screen">
              <Screenshot name="ih-coastal" alt="A rental website made with IndieHost Builder" />
            </span>
          </WorkLink>
          <WorkLink slug="parcela-ja">
            <span className="tile phones">
              <Screenshot
                name="pj-home"
                alt="Home screen with search, categories and nearby stores"
                sizes="320px"
              />
              <Screenshot name="pj-id" alt="Identity check introduction" sizes="320px" />
              <Screenshot name="pj-wallet" alt="Transactions in progress and completed" sizes="320px" />
            </span>
          </WorkLink>
        </div>
      </div>
      <div className="section">
        <h2>Earlier work</h2>
        <div className="work-grid">
          <WorkLink slug="mobileodt">
            <span className="tile device">
              <Screenshot
                name="eva"
                alt="Handheld MobileODT device with the captured images screen, clinical image blurred"
                sizes="320px"
              />
            </span>
          </WorkLink>
          <WorkLink slug="wix-payments">
            <span className="tile screen">
              <Screenshot name="wix-choose" alt="Screen where a merchant chooses how customers can pay" />
            </span>
          </WorkLink>
        </div>
      </div>
      <section className="section">
        <h2>More work</h2>
        <div className="more-work">
          <div>
            <span className="tile cover">
              <Screenshot name="nanit" alt="Nanit camera beside its app, on the step for choosing a stand" />
            </span>
            <h3>Nanit</h3>
            <p>Onboarding, setup and connection troubleshooting for an AI baby monitor.</p>
          </div>
          <div>
            <span className="tile single">
              <Screenshot
                name="fk"
                alt="Family Keeper screen for adding a child’s year of birth"
                sizes="320px"
              />
            </span>
            <h3>Family Keeper, Cybereason</h3>
            <p>iOS app for keeping children safe online.</p>
          </div>
          <div>
            <span className="tile screen">
              <Screenshot name="hyper" alt="HyperAd list of generated ad scripts" />
            </span>
            <h3>HyperAd</h3>
            <p>A web app that writes ad scripts with AI.</p>
          </div>
        </div>
      </section>
      <section id="experience" className="section">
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
      <section className="section">
        <h2>Where I fit in a team</h2>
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
      <section className="section about">
        <Screenshot name="yaniv" alt="Portrait of Yaniv Tsoref" />
        <div>
          <p className="statement">
            Being part of the decision on how a product is built makes every design conversation after it
            faster.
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

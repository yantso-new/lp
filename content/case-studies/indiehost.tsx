import { Screenshot } from "@/components/portfolio/screenshot";
import type { CaseStudy } from "./types";

export const indiehost: CaseStudy = {
  slug: "indiehost",
  name: "IndieHost Builder",
  title: "A website for a rental home, from one link",
  summary: "Paste an Airbnb link and get a website for your rental home.",
  role: "Product, design and build, 2026",
  status: "Work in progress",
  facts: [
    ["Role", "Product, design and build"],
    ["When", "December 2026"],
    ["Built with", "Next.js, Cloudflare and AI coding tools"],
    ["Status", "In development, not open to hosts yet"],
  ],
  body: (
    <>
      <figure>
        <div className="frame screen lead-frame">
          <Screenshot priority name="ih-landing" alt="Start page with one field: paste your Airbnb link" />
        </div>
      </figure>
      <div className="text">
        <h2>The problem</h2>
        <div className="copy">
          <p>
            People who rent out a home already have photos, a description and reviews on Airbnb. Their own
            website still starts from a blank page.
          </p>
          <p>
            The idea is to start from the listing: paste the link, answer a few questions, and get a finished
            site.
          </p>
        </div>
      </div>
      <div className="text tight">
        <h2>What I decided</h2>
        <div className="decisions">
          <div>
            <h3>Test the riskiest part first</h3>
            <p>
              Nothing works if the app cannot read a listing, so that came first, on ten real listings. All
              ten came back with a title, a description and photos. The bar was eight.
            </p>
          </div>
          <div>
            <h3>AI writes, it does not design</h3>
            <p>
              The AI fills in the words, picks the photos and orders the sections. The layouts are fixed
              templates, so every site keeps the same standard of design.
            </p>
          </div>
          <div>
            <h3>Changing the look is free</h3>
            <p>
              Three templates share the same content, so a host can switch between them in under a third of a
              second, with no new AI cost.
            </p>
          </div>
          <div>
            <h3>Put a limit on the spending</h3>
            <p>
              Each AI build costs money. New accounts get 20 credits and a build uses five. A daily cap covers
              everyone together, so a busy day cannot become a large bill.
            </p>
          </div>
        </div>
      </div>
      <figure>
        <div className="three-up">
          <Screenshot name="ih-dome-sanctuary" alt="Sample rental website in the Sanctuary template" />
          <Screenshot name="ih-dome-coastal" alt="The same website in the Coastal template" />
          <Screenshot name="ih-dome-noir" alt="The same website in the Noir template" />
        </div>
        <figcaption>
          One set of content in three templates. The photos are of my own dome. All the text, including the
          rating and reviews, is sample data.
        </figcaption>
      </figure>
      <figure className="after-text">
        <div className="frame full-page">
          <Screenshot
            name="ih-page"
            alt="The whole Coastal website: photos, story, amenities, reviews, location, questions and a booking form"
            sizes="(max-width: 760px) 90vw, 800px"
          />
        </div>
        <figcaption>The Coastal template, the whole page. The text, rating and reviews are sample data.</figcaption>
      </figure>
      <figure className="after-text">
        <div className="frame screen lead-frame">
          <Screenshot
            name="ih-progress"
            alt="Progress screen: steps on the left, questions about style, tone and language on the right"
          />
        </div>
        <figcaption>The wait is used to ask the host about style, tone and language.</figcaption>
      </figure>
      <div className="text">
        <h2>Where it stands</h2>
        <div className="copy">
          <p>
            The import, templates, editor, accounts and credits are built and online. One test remains before
            hosts can use it: a real link turned into a finished site in about 90 seconds, on the live app.
          </p>
        </div>
      </div>
    </>
  ),
};

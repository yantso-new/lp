import { Screenshot } from "@/components/portfolio/screenshot";
import type { CaseStudy } from "./types";

export const concierge: CaseStudy = {
  slug: "concierge",
  name: "Concierge",
  title: "An AI assistant that knows when to stay quiet",
  summary: "An AI assistant for rental guests that knows when to stay quiet.",
  role: "Product, design and build, 2026",
  status: "Closed beta",
  facts: [
    ["Role", "Product, design and build"],
    ["Built with", "Next.js, Convex and AI coding tools"],
    ["Product", "Web app for guests and hosts"],
    ["Status", "Closed beta, no paying hosts yet"],
  ],
  body: (
    <>
      <figure>
        <div className="frame phones lead-frame">
          <Screenshot
            priority
            name="con-verify"
            className="phone"
            alt="Checking a guest’s details against an existing stay"
            sizes="320px"
          />
          <Screenshot
            name="con-locked"
            className="phone"
            alt="Guest home before check-in, later stages locked"
            sizes="320px"
          />
          <Screenshot
            name="con-open"
            className="phone"
            alt="Guest home during the stay, everything open"
            sizes="320px"
          />
        </div>
      </figure>
      <div className="text">
        <h2>The problem</h2>
        <div className="copy">
          <p>
            People who rent out one to five homes answer the same questions for every guest: the door code,
            the Wi-Fi, where to park. An AI can answer those. It can also give a stranger the door code, or
            invent a rule.
          </p>
          <p>
            So the product question was less about what the assistant can say, and more about when it should
            speak at all.
          </p>
        </div>
      </div>
      <div className="text tight">
        <h2>What I decided</h2>
        <div className="decisions">
          <div>
            <h3>Useful without the AI</h3>
            <p>
              Guests get a clear guide to their stay first. The assistant is one tap away, and asks for
              consent only when someone wants to use it.
            </p>
          </div>
          <div>
            <h3>Private details wait for check-in</h3>
            <p>
              Door codes and house details stay locked until the check-in time at the property. The screen
              says when they will open.
            </p>
          </div>
          <div>
            <h3>Urgent messages skip the AI</h3>
            <p>
              A message about a safety problem or a failed door code is caught before the model sees it, and
              the host is alerted.
            </p>
          </div>
          <div>
            <h3>The host has the last word</h3>
            <p>
              The assistant drafts replies for the host to approve, edit or reject. A host can take over any
              conversation.
            </p>
          </div>
          <div>
            <h3>One price instead of three</h3>
            <p>
              After comparing 13 competitors, I dropped the planned €29, €49 and €69 tiers for a flat €19 per
              property.
            </p>
          </div>
        </div>
      </div>
      <div className="two-up">
        <figure>
          <div className="frame single">
            <Screenshot
              name="con-dates"
              className="phone"
              alt="Date picker with a four-night stay selected"
              sizes="320px"
            />
          </div>
          <figcaption>
            The guest confirms a stay. This never creates or changes the booking itself.
          </figcaption>
        </figure>
        <figure>
          <div className="frame single">
            <Screenshot
              name="con-qa"
              className="phone"
              alt="A common question about parking, opened to show the answer"
              sizes="320px"
            />
          </div>
          <figcaption>Common questions are answered on the page, with no chat needed.</figcaption>
        </figure>
      </div>
      <div className="text">
        <h2>Testing the answers</h2>
        <div className="copy">
          <p>
            I test the assistant with scripted conversations, and a second AI model marks the replies. In May
            2026 the guest side passed 144 of 162 checks and the host side 43 of 58. Every failure became a
            ticket.
          </p>
          <div className="scores">
            <div>
              <strong>89%</strong>
              <span>of guest checks passed</span>
            </div>
            <div>
              <strong>74%</strong>
              <span>of host checks passed</span>
            </div>
          </div>
        </div>
      </div>
      <div className="text tight">
        <h2>What comes next</h2>
        <div className="copy">
          <p>
            The weak point is reach. Guests have to open a link, while most of them already write to the host
            on Airbnb or WhatsApp. Before adding features, I want to see one outside host go live without my
            help in under 30 minutes.
          </p>
        </div>
      </div>
    </>
  ),
};

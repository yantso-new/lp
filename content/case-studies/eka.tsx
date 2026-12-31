import { Screenshot } from "@/components/portfolio/screenshot";
import type { CaseStudy } from "./types";

export const eka: CaseStudy = {
  slug: "eka",
  name: "Eka",
  title: "Checking in a class when the signal drops",
  summary:
    "An Android app for yoga teachers to check people in and take payment, even when the signal drops.",
  role: "Product, design and build, 2025 to now",
  status: "Ready for pilot",
  facts: [
    ["Role", "Product, design and build"],
    ["When", "2025 to now"],
    ["Built with", "Expo, React Native, Convex and AI coding tools"],
    ["Status", "Android app ready for a two-teacher pilot"],
  ],
  body: (
    <>
      <figure>
        <div className="frame phones lead-frame">
          <Screenshot
            priority
            name="eka-door"
            className="phone"
            alt="Class list with no signal: three people checked in, two waiting to send"
            sizes="320px"
          />
          <Screenshot
            name="eka-pay"
            className="phone"
            alt="Settle up sheet with a Paid by cash button opened to show other methods"
            sizes="320px"
          />
          <Screenshot
            name="eka-paid"
            className="phone"
            alt="Settle up sheet with everyone paid"
            sizes="320px"
          />
        </div>
        <figcaption>
          Check-in with no signal, taking a payment, and the end of class. Screens are drawn from the app’s
          own code and show sample data.
        </figcaption>
      </figure>
      <div className="text">
        <h2>The problem</h2>
        <div className="copy">
          <p>
            Independent yoga teachers check people in, note who paid and track class packs. They do it at the
            studio door, on a phone, often with one hand.
          </p>
          <p>
            Signal in a studio comes and goes. A review of the app showed that it said nothing when a tap had
            not reached the server. A teacher could believe a payment was saved when it was not.
          </p>
        </div>
      </div>
      <div className="text tight">
        <h2>What I decided</h2>
        <div className="decisions">
          <div>
            <h3>Attendance first, bookings later</h3>
            <p>
              The original plan had public booking pages and card payments. I cut the pilot to classes,
              check-ins and money owed. The rest waits until teachers show they use it.
            </p>
          </div>
          <div>
            <h3>Everything within reach of a thumb</h3>
            <p>
              I compared three layouts and chose one bottom bar. It holds the connection status, the search
              and the next step. Every row ends in one large button.
            </p>
          </div>
          <div>
            <h3>Say what is really saved</h3>
            <p>
              A draft said “Saved on this phone”, which was not true: closing the app would lose the change.
              It now says how many changes are waiting and asks the teacher to keep Eka open.
            </p>
          </div>
          <div>
            <h3>Put the likely answer on the button</h3>
            <p>
              Three small payment buttons became one: “Paid · Cash”. It remembers how each person paid last
              time, so the usual case takes one tap and a change takes two.
            </p>
          </div>
          <div>
            <h3>Set a class without a dialog</h3>
            <p>
              The next seven days and the teacher’s usual times sit on the form. A typical class takes two
              taps to schedule. With the standard Android pickers it took five.
            </p>
          </div>
        </div>
      </div>
      <div className="two-up">
        <figure>
          <div className="frame single">
            <Screenshot
              name="eka-date"
              className="phone"
              alt="New class form with Tuesday and 18:00 chosen"
              sizes="320px"
            />
          </div>
          <figcaption>Tuesday at 18:00, set in two taps.</figcaption>
        </figure>
        <figure>
          <div className="frame single">
            <Screenshot
              name="eka-hours"
              className="phone"
              alt="New class form with the hours shown in place of the usual times"
              sizes="320px"
            />
          </div>
          <figcaption>For an unusual time, the hours open in the same place.</figcaption>
        </figure>
      </div>
      <div className="text">
        <h2>How I worked with AI</h2>
        <div className="copy">
          <p>
            I set the goal and the limits, and ask for two or three different options. I choose one, say what
            is wrong with it, and only then have it built. AI agents write most of the code, and changes come
            back as pull requests to review.
          </p>
          <p>
            The time picker shows why the choosing matters. The first version opened a separate sheet for
            unusual times. I rejected it. The next one kept the hours and minutes on the form, and took four
            taps where the sheet took five.
          </p>
        </div>
      </div>
      <div className="text tight">
        <h2>What comes next</h2>
        <div className="copy">
          <p>
            The pilot. The question is a simple one: after a few weeks, do both teachers still log every
            class?
          </p>
        </div>
      </div>
    </>
  ),
};

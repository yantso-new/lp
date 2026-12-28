import { Screenshot } from "@/components/portfolio/screenshot";
import type { CaseStudy } from "./types";

export const mobileodt: CaseStudy = {
  slug: "mobileodt",
  name: "MobileODT",
  title: "Screening and treatment in a single visit",
  summary: "Cervical screening on a handheld device, and the portal where clinicians review it.",
  role: "Lead product designer, 2018 to 2019",
  facts: [
    ["Role", "Lead product designer"],
    ["When", "2018 to 2019"],
    ["Product", "Android device app and web portal"],
    ["Field", "Women’s health, AI"],
  ],
  body: (
    <>
      <figure>
        <div className="frame device lead-frame">
          <Screenshot
            priority
            name="eva"
            alt="Handheld MobileODT device with the captured images screen, clinical image blurred"
            sizes="320px"
          />
        </div>
        <figcaption>The app on the device. Clinical images are blurred throughout.</figcaption>
      </figure>
      <div className="text">
        <h2>The problem</h2>
        <div className="copy">
          <p>
            MobileODT makes a handheld device for cervical cancer screening. A clinician takes images during
            the exam, and the result may need a second opinion from someone who is not in the room.
          </p>
          <p>
            That makes one workflow across two places: a small screen held in one hand during an exam, and a
            desk where the images are studied later.
          </p>
        </div>
      </div>
      <div className="text tight">
        <h2>What I designed</h2>
        <div className="decisions">
          <div>
            <h3>The exam on the device</h3>
            <p>
              I led design improvements to the Android app, including the AI feature that supports screening.
            </p>
          </div>
          <div>
            <h3>Notes on the image itself</h3>
            <p>
              Clinicians mark findings directly on the image, so a note stays with the exact place it
              describes.
            </p>
          </div>
          <div>
            <h3>The clinician portal</h3>
            <p>
              A patient list built for quick lookup by name, record number or exam date, leading to each exam
              and its images.
            </p>
          </div>
          <div>
            <h3>Help from a distance</h3>
            <p>
              Remote experts can review an exam and advise, which supports screening and treating in the same
              visit.
            </p>
          </div>
        </div>
      </div>
      <figure>
        <Screenshot
          name="odt-desk"
          className="wide-image"
          alt="Clinician portal on a desktop screen beside the handheld device, clinical image blurred"
        />
        <figcaption>An exam in the portal, with the clinician’s notes beside the image.</figcaption>
      </figure>
      <div className="two-up follow">
        <figure>
          <div className="frame screen">
            <Screenshot name="odt-patients" alt="Patient list with sample data" />
          </div>
          <figcaption>The patient list, shown with sample data.</figcaption>
        </figure>
        <figure>
          <div className="frame frame-fill">
            <Screenshot name="odt-cal" alt="Date filter open over the patient list" />
          </div>
          <figcaption>Finding exams by date.</figcaption>
        </figure>
      </div>
    </>
  ),
};

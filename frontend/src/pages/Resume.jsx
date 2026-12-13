import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";

const DOCUMENTS = {
  resume: {
    title: "Professional Resume",
    subtitle: "ATS-friendly one-page resume for job applications.",
    url: "/resume/resume.pdf",
    filename: "Yeshwanth-A-ATS-Resume.pdf",
    icon: "solar:document-text-bold-duotone",
  },
  cv: {
    title: "Curriculum Vitae",
    subtitle:
      "Detailed profile covering projects, education, skills and certifications.",
    url: "/resume/cv.pdf",
    filename: "Yeshwanth-A-CV.pdf",
    icon: "solar:documents-bold-duotone",
  },
};

export default function Resume() {
  const [availability, setAvailability] = useState({
    resume: false,
    cv: false,
  });

  const [checking, setChecking] = useState(true);
  const [activeDocument, setActiveDocument] = useState("resume");

  useEffect(() => {
    let active = true;

    Promise.all(
      Object.entries(DOCUMENTS).map(async ([key, document]) => {
        try {
          const response = await fetch(document.url, {
            method: "HEAD",
            cache: "no-store",
          });

          return [key, response.ok];
        } catch {
          return [key, false];
        }
      }),
    )
      .then((results) => {
        if (active) {
          setAvailability(Object.fromEntries(results));
        }
      })
      .finally(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const selected = DOCUMENTS[activeDocument];

  const availableDocuments = Object.keys(DOCUMENTS).filter(
    (key) => availability[key],
  );

  return (
    <section className="section-pad">
      <div className="container-wide max-w-5xl">
        <p className="eyebrow">RESUME & CV</p>

        <div className="mt-3">
          <h1 className="display text-4xl font-extrabold md:text-5xl">
            A closer look at my journey.
          </h1>

          <p className="muted mt-4 max-w-2xl leading-7">
            Explore my professional resume and detailed curriculum vitae,
            including my technical skills, projects, education and
            certifications.
          </p>
        </div>

        {checking ? (
          <div className="card mt-8 p-8 text-center muted">
            Checking document availability…
          </div>
        ) : availableDocuments.length > 0 ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2 mt-8">
              {Object.entries(DOCUMENTS).map(([key, document]) => {
                const available = availability[key];
                const selected = activeDocument === key;

                return (
                  <button
                    key={key}
                    type="button"
                    disabled={!available}
                    onClick={() => setActiveDocument(key)}
                    className={`card p-5 text-left transition-all ${
                      selected
                        ? "border-2 border-[#176b49] bg-[#f0f6f1]"
                        : "border border-[#eee9e1] hover:border-[#b8cfbf]"
                    } ${!available ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#eaf4ef] text-[#16866A]">
                        <Icon icon={document.icon} width="27" />
                      </div>

                      {available ? (
                        <span className="text-xs font-semibold text-[#16866A]">
                          Available
                        </span>
                      ) : (
                        <span className="text-xs text-amber-700">
                          Not uploaded
                        </span>
                      )}
                    </div>

                    <h2 className="display mt-4 text-xl font-bold">
                      {document.title}
                    </h2>

                    <p className="muted mt-2 text-sm leading-6">
                      {document.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="eyebrow">DOCUMENT PREVIEW</p>
                <h2 className="display mt-1 text-2xl font-bold">
                  {selected.title}
                </h2>
              </div>

              {availability[activeDocument] && (
                <a
                  href={selected.url}
                  download={selected.filename}
                  className="btn-primary shrink-0"
                >
                  <Icon icon="solar:download-linear" width="19" />
                  Download {activeDocument === "resume" ? "Resume" : "CV"}
                </a>
              )}
            </div>

            <div className="card mt-5 overflow-hidden p-2 sm:p-4">
              <iframe
                key={selected.url}
                title={`${selected.title} preview`}
                src={`${selected.url}#view=FitH`}
                className="h-[75vh] min-h-[520px] w-full rounded-xl bg-white"
              />
            </div>
          </>
        ) : (
          <div className="card mt-8 p-8 text-center sm:p-12">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-[#eaf4ef] text-[#16866A]">
              <Icon icon="solar:document-add-bold-duotone" width="34" />
            </div>

            <h2 className="display mt-5 text-2xl font-bold">
              Resume and CV PDFs haven't been added yet
            </h2>

            <p className="muted mx-auto mt-3 max-w-xl leading-7">
              Add both PDF files to <code>frontend/public/resume/</code>. They
              will automatically appear here for visitors to preview and
              download.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

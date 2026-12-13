import { useState } from "react";
import { Icon } from "@iconify/react";
import SectionTitle from "../components/common/SectionTitle";

const certificates = [
  {
    title: "ReactJS",
    category: "Frontend Development",
    image: "/certificates/reactjs.png",
  },
  {
    title: "Database",
    category: "Database Management",
    image: "/certificates/database.png",
  },
  {
    title: "Advanced JavaScript",
    category: "JavaScript Development",
    image: "/certificates/advanced-js.png",
  },
  {
    title: "Node.js",
    category: "Backend Development",
    image: "/certificates/nodejs.png",
  },
  {
    title: "JavaScript Basics",
    category: "Programming Fundamentals",
    image: "/certificates/js-basics.png",
  },
  {
    title: "HTML, CSS & Tailwind CSS",
    category: "Web Design & Styling",
    image: "/certificates/html-css-tailwind.png",
  },
  {
    title: "IIT-M Pravartak Certified Full Stack Development",
    category: "Full Stack Development with AI Tools",
    image: "/certificates/iitm-pravartak-full-stack-ai.png",
    featured: true,
  },
];

export default function CertificationsSection() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <section id="certifications" className="section-pad bg-[#f8f6ef]">
      <div className="container-wide">
        {/* Section heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-12">
          <div>
            <SectionTitle
              eyebrow="LEARNING & ACHIEVEMENTS"
              title="Certifications & Credentials."
            />

            <p className="text-sm leading-7 text-[#817970] max-w-xl mt-3">
              A collection of certifications earned through my full-stack
              development learning journey with GUVI and IIT-M Pravartak.
            </p>
          </div>

          <a
            href="/certificates/all-certificates.pdf"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary inline-flex items-center gap-2 shrink-0"
          >
            <Icon icon="solar:folder-open-bold-duotone" width="19" />
            View All Certificates
            <Icon icon="solar:arrow-up-right-linear" width="16" />
          </a>
        </div>

        {/* Achievement summary */}
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <div className="flex items-center gap-3 bg-white rounded-2xl border border-[#e8e5d9] px-5 py-4">
            <div className="w-11 h-11 rounded-xl bg-[#176b49]/10 grid place-items-center">
              <Icon
                icon="solar:diploma-verified-bold-duotone"
                className="text-2xl text-[#176b49]"
              />
            </div>

            <div>
              <p className="text-2xl font-extrabold text-[#302f29]">
                {certificates.length}
              </p>
              <p className="text-xs text-[#817970]">Certificates earned</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white rounded-2xl border border-[#e8e5d9] px-5 py-4">
            <div className="w-11 h-11 rounded-xl bg-[#b28d4d]/10 grid place-items-center">
              <Icon
                icon="solar:buildings-2-bold-duotone"
                className="text-2xl text-[#b28d4d]"
              />
            </div>

            <div>
              <p className="text-sm font-bold text-[#302f29]">GUVI · HCL</p>
              <p className="text-xs text-[#817970]">
                Full Stack Development Programme
              </p>
            </div>
          </div>
        </div>

        {/* Certificate gallery */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((certificate, index) => (
            <article
              key={certificate.title}
              className={`group bg-white rounded-3xl overflow-hidden border border-[#e8e5d9] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${
                certificate.featured ? "lg:col-span-2" : ""
              }`}
            >
              {/* Certificate preview */}
              <button
                type="button"
                onClick={() => setSelectedCertificate(certificate)}
                className="relative block w-full overflow-hidden bg-[#f3f0e8] text-left"
                aria-label={`View ${certificate.title} certificate`}
              >
                <img
                  src={certificate.image}
                  alt={`${certificate.title} certificate`}
                  loading="lazy"
                  className={`w-full object-contain transition-transform duration-500 group-hover:scale-[1.03] ${
                    certificate.featured ? "h-64 md:h-80" : "h-52"
                  }`}
                />

                <div className="absolute inset-0 bg-[#176b49]/0 group-hover:bg-[#176b49]/10 transition-colors flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full bg-white text-[#176b49] shadow-lg grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Icon icon="solar:magnifer-zoom-in-bold" width="23" />
                  </span>
                </div>

                {certificate.featured && (
                  <span className="absolute top-4 left-4 bg-[#176b49] text-white text-[10px] tracking-wider font-bold px-3 py-2 rounded-full">
                    FEATURED CERTIFICATION
                  </span>
                )}
              </button>

              {/* Certificate information */}
              <div className="p-5">
                <div className="flex items-center gap-2 text-[#176b49] mb-3">
                  <Icon icon="solar:verified-check-bold" width="16" />
                  <span className="text-[10px] font-bold tracking-widest uppercase">
                    Certificate of Completion
                  </span>
                </div>

                <h3 className="display font-extrabold text-lg text-[#302f29]">
                  {certificate.title}
                </h3>

                <p className="text-xs text-[#817970] mt-2">
                  {certificate.category}
                </p>

                <div className="flex items-center justify-between mt-5 pt-4 border-t border-[#eeeae1]">
                  <span className="text-[11px] text-[#888176]">
                    December 10, 2026
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(certificate)}
                    className="text-xs font-bold text-[#176b49] inline-flex items-center gap-1 hover:gap-2 transition-all"
                  >
                    View Certificate
                    <Icon icon="solar:arrow-right-linear" width="15" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Certificate viewer */}
        {selectedCertificate && (
          <div
            className="fixed inset-0 z-[100] bg-[#1d2923]/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedCertificate(null)}
            role="presentation"
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={selectedCertificate.title}
              className="relative w-full max-w-5xl max-h-[92vh] bg-white rounded-3xl overflow-hidden shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#eeeae1]">
                <div>
                  <h3 className="font-bold text-[#302f29]">
                    {selectedCertificate.title}
                  </h3>
                  <p className="text-xs text-[#817970] mt-1">GUVI · HCL</p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={selectedCertificate.image}
                    download
                    className="w-10 h-10 rounded-xl bg-[#f2f5ef] text-[#176b49] grid place-items-center hover:bg-[#e4eee6]"
                    aria-label="Download certificate image"
                  >
                    <Icon icon="solar:download-bold" width="19" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(null)}
                    className="w-10 h-10 rounded-xl bg-[#f5f2eb] text-[#302f29] grid place-items-center hover:bg-[#eee8dc]"
                    aria-label="Close certificate viewer"
                  >
                    <Icon icon="solar:close-circle-bold" width="21" />
                  </button>
                </div>
              </div>

              <div className="p-3 md:p-6 overflow-auto max-h-[calc(92vh-75px)] bg-[#f8f6ef]">
                <img
                  src={selectedCertificate.image}
                  alt={`${selectedCertificate.title} full certificate`}
                  className="w-full h-auto object-contain rounded-xl"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

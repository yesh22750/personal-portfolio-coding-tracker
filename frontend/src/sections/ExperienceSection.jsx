import SectionTitle from "../components/common/SectionTitle";
export default function ExperienceSection() {
  return (
    <section className="section-pad">
      <div className="container-wide">
        <SectionTitle
          eyebrow="THE JOURNEY"
          title="Learning by doing."
          description="A growing timeline of the things I learn, build and contribute to."
        />
        <div className="card p-7 md:p-10">
          <div className="flex gap-5">
            <div className="w-3 h-3 rounded-full bg-[#16866A] mt-2 ring-4 ring-[#eaf4ef]" />
            <div>
              <p className="eyebrow">CURRENT · CONTINUOUS</p>
              <h3 className="display text-2xl font-extrabold mt-2">
                Full-stack development & problem solving
              </h3>
              <p className="text-sm muted mt-3 leading-7">
                Building projects with the MERN stack, strengthening JavaScript
                fundamentals and practising data structures and algorithms.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

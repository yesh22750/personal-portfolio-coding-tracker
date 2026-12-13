import { Link } from "react-router-dom";
import SectionTitle from "../components/common/SectionTitle";
export default function ContactSection() {
  return (
    <section className="section-pad bg-[#f1ede5]">
      <div className="container-wide text-center">
        <SectionTitle
          center
          eyebrow="HAVE A PROJECT IN MIND?"
          title="Let's make something meaningful."
          description="Open to thoughtful conversations, collaboration and new opportunities."
        />
        <Link to="/contact" className="btn-primary">
          Start a conversation →
        </Link>
      </div>
    </section>
  );
}

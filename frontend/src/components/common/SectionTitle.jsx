export default function SectionTitle({
  eyebrow,
  title,
  description,
  center = false,
}) {
  return (
    <div className={`${center ? "text-center" : ""} mb-10`}>
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="display text-4xl md:text-5xl font-extrabold text-[#382F2A]">
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-sm md:text-base text-[#817970] max-w-xl leading-7 ${center ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

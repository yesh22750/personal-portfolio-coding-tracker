import { Icon } from "@iconify/react";

export default function SkillCard({ category, icon, skills }) {
  return (
    <article className="group rounded-2xl border border-[#EAE5DC] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#16866A]/40 hover:shadow-xl">
      <div className="mb-5 flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#EAF3ED] text-[#16866A]">
          <Icon icon={icon} className="text-2xl" />
        </div>

        <h3 className="font-bold text-[#382F2A]">{category}</h3>
      </div>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="flex items-center gap-2 rounded-lg border border-[#EAE5DC] bg-[#FAF9F6] px-3 py-2 transition-colors hover:bg-[#EAF3ED]"
          >
            {skill.icon && (
              <Icon icon={skill.icon} className="text-lg text-[#16866A]" />
            )}

            <span className="text-sm font-medium text-[#514940]">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </article>
  );
}

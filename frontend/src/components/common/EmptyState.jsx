import { Icon } from "@iconify/react";
export default function EmptyState({
  title = "Nothing here yet",
  text = "Add your first item to get started.",
}) {
  return (
    <div className="text-center py-12">
      <Icon
        icon="solar:inbox-line-bold-duotone"
        className="mx-auto text-4xl text-[#c6bcae]"
      />
      <h3 className="font-bold mt-3">{title}</h3>
      <p className="text-sm muted mt-1">{text}</p>
    </div>
  );
}

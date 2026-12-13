import ContentManager from "./ContentManager";
export default function ManageExperience() {
  return (
    <ContentManager
      title="Experience"
      endpoint="experience"
      fields={[
        { name: "company", label: "Company / organization", required: true },
        { name: "role", label: "Role", required: true },
        { name: "startDate", label: "Start date", type: "date" },
        { name: "endDate", label: "End date", type: "date" },
        { name: "description", label: "Description", type: "textarea" },
      ]}
    />
  );
}

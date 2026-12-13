import ContentManager from "./ContentManager";
export default function ManageEducation() {
  return (
    <ContentManager
      title="Education"
      endpoint="education"
      fields={[
        { name: "institution", label: "Institution", required: true },
        { name: "qualification", label: "Qualification", required: true },
        { name: "field", label: "Field of study" },
        { name: "startDate", label: "Start date", type: "date" },
        { name: "endDate", label: "End date", type: "date" },
        { name: "description", label: "Description", type: "textarea" },
      ]}
    />
  );
}

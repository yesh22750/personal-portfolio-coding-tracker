import ContentManager from "./ContentManager";
export default function ManageAchievements() {
  return (
    <ContentManager
      title="Achievements & certifications"
      endpoint="achievements"
      fields={[
        { name: "title", label: "Title", required: true },
        { name: "issuer", label: "Issuer" },
        { name: "kind", label: "Type" },
        { name: "issueDate", label: "Issue date", type: "date" },
        { name: "credentialUrl", label: "Credential URL" },
        { name: "description", label: "Description", type: "textarea" },
      ]}
    />
  );
}

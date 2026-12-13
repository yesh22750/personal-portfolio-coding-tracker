# Database schema

- Admin: name, unique email, passwordHash, role.
- Project: title, description, techStack, category, liveUrl, repoUrl, featured, image, sortOrder.
- Skill: name, category, level, sortOrder.
- CodingProblem: title, platform, topic, difficulty, problemUrl, solutionUrl, status, solvedAt, notes.
- CodingActivity: date, count, source (manual by default).
- Education: institution, qualification, field, startDate, endDate, description.
- Experience: company, role, startDate, endDate, description, highlights.
- Achievement: title, issuer, issueDate, credentialUrl, kind, description.
- Contact: name, email, subject, message, read.

DSA analytics are derived from CodingProblem records, not GitHub commit data.

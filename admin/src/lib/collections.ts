export type FieldType = "text" | "textarea" | "number" | "boolean" | "date" | "url" | "list" | "select" | "lines";

export type FieldDefinition = {
  key: string;
  label: string;
  type?: FieldType;
  required?: boolean;
  hint?: string;
  defaultValue?: string | boolean;
  /** Choices for a "select" field. */
  options?: Array<{ value: string; label: string }>;
  /** Show thumbnails of the image address(es) typed in this field. */
  preview?: boolean;
  /** Adds "Upload from computer" and "Choose from website images" under the field. */
  upload?: boolean;
};

export type CollectionDefinition = {
  slug: string;
  label: string;
  singular: string;
  description: string;
  icon: string;
  titleField: string;
  fields: FieldDefinition[];
};

export const collections: CollectionDefinition[] = [
  {
    slug: "blogs", label: "Blogs", singular: "blog post", description: "Write and publish articles.", icon: "✎", titleField: "title",
    fields: [
      { key: "title", label: "Title", required: true }, { key: "slug", label: "Slug", required: true, hint: "Used in the public URL. Automatically suggested from the title." },
      { key: "excerpt", label: "Excerpt", type: "textarea", required: true }, { key: "content", label: "Article content", type: "textarea" },
      { key: "cover", label: "Cover image URL", type: "url" }, { key: "date", label: "Publish date", type: "date", required: true },
      { key: "author", label: "Author" }, { key: "readingTime", label: "Reading time (minutes)", type: "number" },
      { key: "tags", label: "Tags", type: "list", hint: "Separate items with commas." }, { key: "published", label: "Published", type: "boolean", defaultValue: true },
    ],
  },
  {
    slug: "certificates", label: "Certificates", singular: "certificate", description: "Manage credentials and verification links.", icon: "◇", titleField: "title",
    fields: [
      { key: "title", label: "Certificate title", required: true }, { key: "slug", label: "Slug", required: true },
      { key: "issuer", label: "Issuing organization", required: true }, { key: "date", label: "Issue date", type: "date", required: true },
      { key: "image", label: "Certificate image URL", type: "url" }, { key: "description", label: "Description", type: "textarea" },
      { key: "skills", label: "Skills covered", type: "list" }, { key: "credentialId", label: "Credential ID" },
      { key: "credentialUrl", label: "Credential verification URL", type: "url" },
    ],
  },
  {
    slug: "skills", label: "Skills", singular: "skill", description: "Showcase your skills and expertise.", icon: "✳", titleField: "name",
    fields: [
      { key: "name", label: "Skill name", required: true }, { key: "slug", label: "Slug", required: true },
      { key: "category", label: "Category", required: true }, { key: "icon", label: "Icon (emoji or short label)" },
      { key: "level", label: "Skill level (0–100)", type: "number", required: true }, { key: "summary", label: "Summary", type: "textarea" },
      { key: "description", label: "Description", type: "textarea" }, { key: "yearsOfExperience", label: "Years of experience", type: "number" },
      { key: "highlights", label: "Highlights", type: "list" }, { key: "tools", label: "Tools", type: "list" },
    ],
  },
  {
    slug: "projects", label: "Projects", singular: "project", description: "Update your portfolio projects.", icon: "▣", titleField: "title",
    fields: [
      { key: "title", label: "Project title", required: true }, { key: "slug", label: "Slug", required: true },
      { key: "description", label: "Short description", type: "textarea", required: true }, { key: "longDescription", label: "Full description", type: "textarea" },
      { key: "image", label: "Cover image", preview: true, upload: true, hint: "The first picture on the project card. Upload one, pick a website image, or paste a link." }, { key: "featured", label: "Feature on home page", type: "boolean" },
      { key: "tags", label: "Tags", type: "list" }, { key: "techStack", label: "Technology stack", type: "list" },
      { key: "gallery", label: "More project images", type: "lines", preview: true, upload: true, hint: "One image address per line; uploads are added as new lines. The project card swaps through the cover and these images, and the project page shows them as a gallery." }, { key: "client", label: "Client" }, { key: "role", label: "Your role" },
      { key: "duration", label: "Duration" }, { key: "completedAt", label: "Completed at" },
      { key: "liveUrl", label: "Live project URL", type: "url" }, { key: "repoUrl", label: "Repository URL", type: "url" },
    ],
  },
  {
    slug: "experiences", label: "Experience", singular: "experience", description: "Manage your roles and work history.", icon: "⌁", titleField: "title",
    fields: [
      { key: "title", label: "Role title", required: true }, { key: "slug", label: "Slug", required: true },
      { key: "company", label: "Company", required: true }, { key: "companyLogo", label: "Company logo URL", type: "url" },
      { key: "companyUrl", label: "Company website", type: "url" }, { key: "location", label: "Location" },
      { key: "startDate", label: "Start date", type: "date", required: true }, { key: "endDate", label: "End date", type: "date" },
      { key: "current", label: "Current role", type: "boolean" }, { key: "type", label: "Employment type", required: true },
      { key: "summary", label: "Summary", type: "textarea" }, { key: "description", label: "Description", type: "textarea" },
      { key: "responsibilities", label: "Responsibilities", type: "list" }, { key: "achievements", label: "Achievements", type: "list" },
      { key: "techStack", label: "Technology stack", type: "list" },
    ],
  },
  {
    slug: "educations", label: "Education", singular: "education entry", description: "Manage education and learning history.", icon: "⌂", titleField: "degree",
    fields: [
      { key: "degree", label: "Degree or qualification", required: true }, { key: "slug", label: "Slug", required: true },
      { key: "institution", label: "Institution", required: true }, { key: "location", label: "Location" },
      { key: "startDate", label: "Start date", type: "date", required: true }, { key: "endDate", label: "End date", type: "date" },
      { key: "logo", label: "Institution logo URL", type: "url" }, { key: "description", label: "Description", type: "textarea" },
    ],
  },
  {
    slug: "photos", label: "Site images", singular: "image", description: "Photos for the home page hero and the about page. Several images on one page swap automatically.", icon: "◐", titleField: "title",
    fields: [
      { key: "title", label: "Title", required: true, hint: "Shown on the home hero card, and read aloud to screen-reader users as the image description." }, { key: "slug", label: "Slug", required: true },
      { key: "image", label: "Image", required: true, preview: true, upload: true, hint: "Upload a photo from your computer, pick one of the website's images, or type a full link (https://…) or a public-folder path such as /hero/kapil-at-work.jpg." },
      {
        key: "placement", label: "Show on", type: "select", required: true, defaultValue: "home",
        options: [{ value: "home", label: "Home page hero" }, { value: "about", label: "About page" }],
      },
      { key: "kicker", label: "Small label", hint: "Home hero only, e.g. “On the job”." },
      { key: "text", label: "Caption", hint: "Home hero only, a short line under the title." },
      { key: "focus", label: "Focus point", hint: "Optional. Which part stays visible when the photo is cropped, e.g. center 25% or top." },
      { key: "order", label: "Display order", type: "number", hint: "Lower numbers show first." },
      { key: "published", label: "Show on the website", type: "boolean", defaultValue: true },
    ],
  },
  {
    slug: "stats", label: "Hero stats", singular: "stat", description: "The numbers on the home and about pages. Pick a live source, or type your own value.", icon: "#", titleField: "label",
    fields: [
      { key: "label", label: "Label", required: true, hint: "Shown under the number, e.g. “Clients served”." }, { key: "slug", label: "Slug", required: true },
      {
        key: "source", label: "Number comes from", type: "select", required: true, defaultValue: "manual",
        hint: "Live sources count your real content, so the number updates by itself when you add projects or experience.",
        options: [
          { value: "manual", label: "Manual: use the value below" },
          { value: "experience-years", label: "Years of experience (from Experience dates)" },
          { value: "projects", label: "Number of projects" },
          { value: "clients", label: "Number of different clients (from each project’s Client field)" },
          { value: "skills", label: "Number of skills" },
          { value: "certificates", label: "Number of certificates" },
          { value: "blogs", label: "Number of published blog posts" },
        ],
      },
      { key: "value", label: "Value", type: "number", hint: "Used when the source is Manual, e.g. 5 design systems. With a live source it is the fallback if the website can't count." },
      { key: "suffix", label: "Suffix", hint: "Optional text after the number, such as + or %." },
      { key: "order", label: "Display order", type: "number", hint: "Lower numbers show first." },
    ],
  },
];

export function getCollection(slug: string) {
  return collections.find((collection) => collection.slug === slug);
}

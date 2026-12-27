// data/certificates.js
// Add your real certificate images inside: public/images/certificates/
// Schema: { image, alt, type, title, issuer, date, description, media: [{ kind, src, alt, caption }], sample }
// Entries with `sample: true` are shown only in development and hidden in production.

export const certificatesTitle = "Certificates & Attestations";

export const certificates = [
  {
    image: "/images/certificates/sample-1.svg",
    alt: "Sample certificate — Applied Signal Systems",
    type: "Certificate",
    title: "Applied Signal Systems",
    issuer: "Placeholder Academy",
    date: "2026",
    description:
      "Placeholder description showing how a multi-sentence summary appears inside the scrollable details panel of the expanded certificate view.",
    media: [
      {
        kind: "photo",
        src: "/images/certificates/sample-media.svg",
        alt: "Sample event photo placeholder",
        caption: "Sample photo caption — click the image to enlarge it.",
      },
    ],
    sample: true,
  },
  {
    image: "/images/certificates/sample-2.svg",
    alt: "Sample attestation — Foundations of Computational Logic",
    type: "Attestation",
    title: "Foundations of Computational Logic",
    issuer: "Placeholder Institute",
    date: "2026",
    description:
      "Placeholder overview for a portrait-oriented attestation. Empty fields are automatically hidden.",
    media: [
      {
        kind: "photo",
        src: "/images/certificates/sample-media.svg",
        alt: "Sample workshop photo placeholder",
        caption: "Sample extra media preview.",
      },
    ],
    sample: true,
  },
  {
    image: "/images/certificates/sample-3.svg",
    alt: "Sample credential — Distributed Data Architecture",
    type: "Credential",
    title: "Distributed Data Architecture",
    issuer: "Placeholder Program",
    date: "2026",
    description:
      "Placeholder summary demonstrating landscape framing and scrollable details alongside the certificate.",
    media: [
      {
        kind: "photo",
        src: "/images/certificates/sample-media.svg",
        alt: "Sample session photo placeholder",
        caption: "Sample photo — click to view full size.",
      },
    ],
    sample: true,
  },
  {
    image: "/images/certificates/sample-4.svg",
    alt: "Sample attestation — Quantitative Modeling Workshop",
    type: "Workshop",
    title: "Quantitative Modeling Workshop",
    issuer: "Placeholder Lab",
    date: "2026",
    description:
      "Placeholder text for a portrait workshop attestation. Supports both photo and video items in media.",
    media: [
      {
        kind: "photo",
        src: "/images/certificates/sample-media.svg",
        alt: "Sample lab photo placeholder",
        caption: "Sample photo caption.",
      },
    ],
    sample: true,
  },
  {
    image: "/images/certificates/sample-5.svg",
    alt: "Sample attestation — Autonomous Systems Track",
    type: "Attestation",
    title: "Autonomous Systems Track",
    issuer: "Placeholder Symposium",
    date: "2026",
    description:
      "Placeholder description for a technical track attestation. Replace with your own entries and remove sample: true.",
    media: [
      {
        kind: "photo",
        src: "/images/certificates/sample-media.svg",
        alt: "Sample symposium photo placeholder",
        caption: "Sample photo — click to enlarge.",
      },
    ],
    sample: true,
  },
  {
    image: "/images/certificates/sample-6.svg",
    alt: "Sample certificate — Statistical Inference Seminar",
    type: "Seminar",
    title: "Statistical Inference Seminar",
    issuer: "Placeholder Faculty",
    date: "2026",
    description:
      "Placeholder text for a seminar certificate. All 6 sample entries are automatically hidden in production builds.",
    media: [
      {
        kind: "photo",
        src: "/images/certificates/sample-media.svg",
        alt: "Sample seminar photo placeholder",
        caption: "Sample seminar photo placeholder.",
      },
    ],
    sample: true,
  },
];

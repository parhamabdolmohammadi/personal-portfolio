import CertificateCard from "./CertificateCard";
import SliderSection from "./SliderSection";
import Sensitive from "./Sensitive";
import {
  featuredCertificate,
  latestFiles,
  newestFirst,
} from "./certificationsData";

// AWS first, since it's the professional certification; then the rest,
// newest first.
const ordered = [
  featuredCertificate,
  ...newestFirst.filter((cert) => cert.file !== featuredCertificate.file),
];

// Home page: certificates in a sliding row.
const CertificationsSection = () => (
  <SliderSection
    id="certifications"
    eyebrow="Certifications"
    title="Certificates I've earned"
    description={`${ordered.length} certificates, from an AWS certification to courses in full-stack development, AI, design patterns, and algorithms.`}
    items={ordered.map((cert) => ({
      key: cert.file,
      node: (
        <Sensitive when={cert.isSensitive}>
          <CertificateCard cert={cert} latest={latestFiles.has(cert.file)} />
        </Sensitive>
      ),
    }))}
    seeAll={{ href: "/Certifications", label: "See all certifications" }}
  />
);

export default CertificationsSection;

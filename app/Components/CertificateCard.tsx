import Image from "next/image";
import { CalendarIcon, ExternalLinkIcon } from "@radix-ui/react-icons";
import { type Certificate, formatDate, previewOf } from "./certificationsData";

// A certificate card: preview picture, title, issuer and date.
// Opens the PDF in a new tab.
const CertificateCard = ({
  cert,
  latest = false,
}: {
  cert: Certificate;
  latest?: boolean;
}) => (
  <a
    href={`/certificates/${cert.file}`}
    target="_blank"
    rel="noopener noreferrer"
    className="group flex h-full flex-col rounded-2xl bg-surface/60 p-4 shadow-lg shadow-black/30 transition-all duration-200 hover:-translate-y-1 hover:bg-surface hover:shadow-xl hover:shadow-brand/15"
  >
    {/* Certificate picture, zooms in slightly on hover */}
    <div className="relative aspect-720/565 overflow-hidden rounded-xl bg-white/5 shadow-md shadow-black/30">
      <Image
        src={previewOf(cert.file)}
        alt=""
        fill
        sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw"
        className="object-cover transition-transform duration-300 group-hover:scale-105"
      />
      {latest && (
        <span className="absolute top-2 right-2 rounded-full bg-linear-to-r from-logo-from to-logo-to px-2.5 py-0.5 text-xs font-semibold text-brand-foreground shadow-md">
          Latest
        </span>
      )}
    </div>

    <h3 className="mt-4 leading-snug font-semibold">{cert.title}</h3>
    <p className="mt-1 text-sm text-foreground/60">{cert.issuer}</p>

    <div className="mt-auto flex items-center justify-between pt-5 text-sm">
      <span className="flex items-center gap-1.5 text-foreground/60">
        <CalendarIcon width="14" height="14" aria-hidden />
        <time dateTime={cert.date}>{formatDate(cert.date)}</time>
      </span>
      <span className="flex items-center gap-1.5 font-medium text-brand">
        View certificate
        <ExternalLinkIcon
          width="14"
          height="14"
          aria-hidden
          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </span>
    </div>
  </a>
);

export default CertificateCard;

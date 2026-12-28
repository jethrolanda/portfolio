import { CERTIFICATES } from "@/data/certificates";
import { ButtonLink } from "./ui/ButtonLink";
import { SectionHeading } from "./ui/SectionHeading";
import { ArrowUpRightIcon, CertificateIcon } from "./ui/icons";

export function CertificatesSection() {
  return (
    <section
      id="certificates"
      aria-labelledby="certificates-title"
      className="section-y border-t border-line"
    >
      <div className="container-page">
        <SectionHeading
          kicker="03 / Certificates"
          title="Credentials"
          id="certificates-title"
        />

        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {CERTIFICATES.map((certificate) => (
            <article
              key={certificate.credentialId}
              className="relative overflow-hidden rounded-[var(--radius)] border border-line bg-surface p-6 transition-[border-color,transform] duration-[var(--dur)] ease-[var(--ease)] hover:-translate-y-0.5 hover:border-accent/60 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full border border-accent/20"
              />
              <div
                aria-hidden="true"
                className="absolute right-0 top-0 h-16 w-16 translate-x-5 -translate-y-5 rounded-full border border-accent/30"
              />

              <div className="relative flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent">
                  <CertificateIcon width={24} height={24} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-h3 font-semibold">
                    {certificate.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {certificate.issuer}
                  </p>
                </div>
              </div>

              <div className="relative mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-5">
                <div>
                  <p className="font-mono text-xs text-muted">Issued</p>
                  <p className="mt-1 text-sm font-medium">
                    {certificate.period}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs text-muted">
                    Credential ID
                  </p>
                  <p className="mt-1 font-mono text-xs text-fg">
                    {certificate.credentialId}
                  </p>
                </div>
              </div>

              <div className="relative mt-5">
                <ButtonLink
                  href={certificate.credentialUrl}
                  target="_blank"
                  variant="primary"
                  aria-label={`View ${certificate.title} credential (opens in a new tab)`}
                  icon={<ArrowUpRightIcon width={16} height={16} />}
                >
                  View credential
                </ButtonLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

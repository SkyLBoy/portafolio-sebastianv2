import React from "react";
import { ArrowUpRight, Award, BookOpen, FileText } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { PERSONAL } from "@/lib/personal";
import { SectionHeader } from "./About";

const Certificates = () => {
  const { lang, t } = useLang();
  const { certificates } = PERSONAL;
  const groups = new Map();
  for (const certificate of certificates) {
    const provider = certificate.provider ?? certificate.issuer;
    if (!groups.has(provider)) groups.set(provider, []);
    groups.get(provider).push(certificate);
  }
  const dateFormat = new Intl.DateTimeFormat(lang === "es" ? "es-MX" : "en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });

  return (
    <section id="certificates" className="section-y relative bg-[var(--section-alt)]">
      <div className="container-x">
        <SectionHeader
          overline={t("certificates.overline")}
          title={t("certificates.title")}
        />

        {groups.size ? (
          <div className="mt-8 grid gap-5 md:mt-10">
            {[...groups].map(([provider, entries]) => (
              <div key={provider} className="rounded-2xl border border-[var(--panel-border)] bg-[var(--panel-bottom)]">
                <h3 className="px-4 py-3 font-heading text-sm font-semibold text-[var(--text-primary)] sm:px-6">
                  {provider}
                </h3>
                <ul className="grid gap-px border-t border-[var(--panel-border)] bg-[var(--panel-border)] rounded-b-2xl sm:grid-cols-2">
                  {entries.map(({
                    id, title, issuer, kind, date, badgeImageUrl, credentialUrl, certificatePdfUrl,
                  }) => {
                    const Icon = kind === "badge" ? Award : BookOpen;
                    const name = title[lang];

                    return (
                      <li key={id} className="credential-row grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-3 bg-[var(--panel-top)] p-4 sm:gap-4 sm:px-6">
                        {badgeImageUrl ? (
                          <a
                            href={badgeImageUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="credential-thumbnail inline-flex rounded-lg"
                            aria-label={`${t("certificates.viewBadge")} · ${name}`}
                            title={t("certificates.viewBadge")}
                          >
                            <img src={badgeImageUrl} alt="" width="48" height="48" loading="lazy" className="rounded-lg object-contain" />
                          </a>
                        ) : (
                          <span className="card-icon inline-flex h-12 w-12 items-center justify-center">
                            <Icon size={19} aria-hidden="true" />
                          </span>
                        )}
                        <div className="min-w-0">
                          <h4 className="break-words font-heading text-base font-semibold leading-snug tracking-tight">
                            {name}
                          </h4>
                          {issuer !== provider && (
                            <p className="mt-1 text-sm text-[var(--text-secondary)]">{issuer}</p>
                          )}
                          <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                            <span className="font-medium">{t(`certificates.${kind}`)}</span>
                            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-current opacity-60" />
                            <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
                          </div>
                          {(credentialUrl || certificatePdfUrl) && (
                            <div className="mt-2 flex flex-wrap gap-x-4">
                              {credentialUrl && (
                                <a href={credentialUrl} className="credential-action" aria-label={`${t("certificates.viewCredential")} · ${name}`}>
                                  {t("certificates.viewCredential")}
                                  <ArrowUpRight size={14} aria-hidden="true" />
                                </a>
                              )}
                              {certificatePdfUrl && (
                                <a href={certificatePdfUrl} target="_blank" rel="noopener noreferrer" className="credential-action" aria-label={`${t("certificates.viewCertificate")} · ${name}`}>
                                  {t("certificates.viewCertificate")}
                                  <FileText size={14} aria-hidden="true" />
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <p className="card-tech flex items-center gap-3 mt-8 p-6 max-w-3xl text-sm text-[var(--text-secondary)]">
            <Award size={20} className="shrink-0 text-[var(--accent)]" aria-hidden="true" />
            {t("certificates.empty")}
          </p>
        )}
      </div>
    </section>
  );
};

export default Certificates;

import React from "react";
import { Award, BookOpen } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import { PERSONAL } from "@/lib/personal";
import { SectionHeader } from "./About";

const Certificates = () => {
  const { lang, t } = useLang();
  const { certificates } = PERSONAL;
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

        {certificates.length ? (
          <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
            {certificates.map(({
              id, title, issuer, kind, date, badgeImageUrl, credentialUrl, certificatePdfUrl,
            }) => {
              const Icon = kind === "badge" ? Award : BookOpen;
              const name = title[lang];

              return (
                <li key={id} className="card-tech p-6 md:p-7">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center card-icon w-11 h-11 shrink-0">
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-heading font-semibold text-base tracking-tight">
                        {name}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)]">{issuer}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[var(--text-secondary)]">
                    <span className="chip">{t(`certificates.${kind}`)}</span>
                    <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
                  </div>
                  {badgeImageUrl && (
                    <a
                      href={badgeImageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 flex w-fit flex-col items-center gap-2 text-sm text-[var(--accent)] underline underline-offset-4"
                      aria-label={`${t("certificates.viewBadge")} · ${name}`}
                    >
                      <img src={badgeImageUrl} alt="" width="120" height="120" loading="lazy" className="object-contain" />
                      {t("certificates.viewBadge")}
                    </a>
                  )}
                  {credentialUrl && (
                    <a
                      href={credentialUrl}
                      aria-label={`${t("certificates.viewCredential")} · ${name}`}
                      className="inline-block mt-4 py-1 text-sm text-[var(--accent)] underline underline-offset-4"
                    >
                      {t("certificates.viewCredential")}
                    </a>
                  )}
                  {certificatePdfUrl && (
                    <a
                      href={certificatePdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t("certificates.viewCertificate")} · ${name}`}
                      className="block w-fit mt-4 py-1 text-sm text-[var(--accent)] underline underline-offset-4"
                    >
                      {t("certificates.viewCertificate")}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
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

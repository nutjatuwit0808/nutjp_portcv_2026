"use client";

import { useState } from "react";
import { useLocale } from "@/context/LocaleContext";
import type { CredentialsData } from "@/types/portfolio";
import credentialsData from "@/data/credentials.json";
import { Section } from "@/components/ui/Section";
import { CredentialPreviewOverlay } from "./CredentialPreviewOverlay";

const data = credentialsData as CredentialsData;

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-4 border-b border-rule py-1.5 text-[0.95rem]">
      <dt className="text-ink-2">{label}</dt>
      <dd className="tnum text-right font-medium">{value}</dd>
    </div>
  );
}

export function Credentials() {
  const { t } = useLocale();
  const [preview, setPreview] = useState<{ url: string; title: string } | null>(null);

  return (
    <Section id="credentials" index={6} district={t("map.campus")} title={t("credentials.title")}>
      <div className="space-y-7">
        {data.education && (
          <div>
            <h3 className="font-display text-lg font-bold">{data.education.institution}</h3>
            <dl className="mt-2">
              <Row label={t("credentials.degree")} value={data.education.degree} />
              <Row label={t("credentials.period")} value={data.education.period} />
              {data.education.gpa && <Row label={t("credentials.gpa")} value={data.education.gpa} />}
            </dl>
            {data.education.transcriptUrl && (
              <button
                type="button"
                onClick={() => setPreview({ url: data.education!.transcriptUrl!, title: t("credentials.transcript") })}
                className="mt-2 text-sm font-semibold underline decoration-rule decoration-2 underline-offset-4 hover:decoration-accent"
              >
                {t("credentials.preview")}: {t("credentials.transcript")}
              </button>
            )}
          </div>
        )}
        {data.toeic && (
          <div>
            <h3 className="font-display text-lg font-bold">{t("credentials.toeic")}</h3>
            <dl className="mt-2">
              <Row label={t("credentials.score")} value={`${data.toeic.score} / ${data.toeic.maxScore}`} />
              <Row label={t("credentials.testDate")} value={data.toeic.date} />
            </dl>
            {data.toeic.pdfUrl && (
              <button
                type="button"
                onClick={() => setPreview({ url: data.toeic!.pdfUrl!, title: t("credentials.toeic") })}
                className="mt-2 text-sm font-semibold underline decoration-rule decoration-2 underline-offset-4 hover:decoration-accent"
              >
                {t("credentials.preview")}: {t("credentials.toeic")}
              </button>
            )}
          </div>
        )}
      </div>

      <CredentialPreviewOverlay
        isOpen={!!preview}
        onClose={() => setPreview(null)}
        imageUrl={preview?.url ?? ""}
        title={preview?.title ?? ""}
      />
    </Section>
  );
}

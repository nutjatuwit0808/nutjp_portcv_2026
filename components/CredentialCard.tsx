"use client";

import { Eye } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/Card";

interface CredentialCardProps {
  title: string;
  icon: LucideIcon;
  tint: string;
  children: React.ReactNode;
  /** ถ้ามี จะแสดงปุ่ม preview */
  preview?: { url: string; title: string };
  onPreviewClick: (url: string, title: string) => void;
  previewLabel: string;
}

/**
 * Card สำหรับ credentials (TOEIC, transcript)
 */
export function CredentialCard({
  title,
  icon: Icon,
  tint,
  children,
  preview,
  onPreviewClick,
  previewLabel,
}: CredentialCardProps) {
  return (
    <Card hover className="h-full">
      <div className="mb-4 flex items-center gap-3">
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tint}`}>
          <Icon size={20} />
        </span>
        <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
      </div>
      <div className="space-y-1.5 text-[#3b3758]">{children}</div>
      {preview && (
        <div className="mt-auto pt-5">
          <button
            type="button"
            onClick={() => onPreviewClick(preview.url, preview.title)}
            className="flex cursor-pointer items-center gap-2 rounded-xl bg-accent-soft px-4 py-2 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-white"
          >
            <Eye size={16} />
            {previewLabel}
          </button>
        </div>
      )}
    </Card>
  );
}

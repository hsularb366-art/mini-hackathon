"use client";

import { useAppState } from "@/components/AppStateProvider";

export default function ToastBanner() {
  const { toast } = useAppState();
  if (!toast) return null;
  return (
    <div className="toast" role="status" aria-live="polite">
      {toast}
    </div>
  );
}

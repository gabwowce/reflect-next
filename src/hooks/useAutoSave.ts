import { useState, useEffect, useRef, useCallback } from "react";

interface UseAutoSaveOptions {
  onSave: () => Promise<void> | void;
  debounceMs?: number;
  onStatusChange?: (status: "idle" | "saving" | "saved") => void;
}

export function useAutoSave({ onSave, debounceMs = 1500, onStatusChange }: UseAutoSaveOptions) {
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">("idle");
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const fadeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const updateStatus = useCallback(
    (status: "idle" | "saving" | "saved") => {
      setSaveStatus(status);
      onStatusChange?.(status);
    },
    [onStatusChange]
  );

  const triggerSave = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (fadeTimeoutRef.current) clearTimeout(fadeTimeoutRef.current);

    timeoutRef.current = setTimeout(async () => {
      updateStatus("saving");
      try {
        await onSave();
        updateStatus("saved");
        fadeTimeoutRef.current = setTimeout(() => {
          updateStatus("idle");
        }, 2000);
      } catch (error) {
        console.error("Auto-save failed:", error);
        updateStatus("idle");
      }
    }, debounceMs);
  }, [onSave, debounceMs, updateStatus]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (fadeTimeoutRef.current) clearTimeout(fadeTimeoutRef.current);
    };
  }, []);

  return { saveStatus, triggerSave };
}

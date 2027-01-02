"use client";
import { useProjectModal } from "@/components/ProjectModalProvider";

export function ProjectModalTrigger({
  children,
  className = "btn",
  solution,
  request,
  analyticsAction,
  analyticsPlacement,
  onAfterClick,
  ariaLabel,
}: {
  children: React.ReactNode;
  className?: string;
  solution?: string;
  request?: string;
  analyticsAction?: string;
  analyticsPlacement?: string;
  onAfterClick?: () => void;
  ariaLabel?: string;
}) {
  const { openProjectModal } = useProjectModal();

  return (
    <button
      type="button"
      className={className}
      aria-label={ariaLabel}
      data-analytics-action={analyticsAction}
      data-analytics-placement={analyticsPlacement}
      onClick={() => {
        onAfterClick?.();
        openProjectModal({ solution, request });
      }}
    >
      {children}
    </button>
  );
}

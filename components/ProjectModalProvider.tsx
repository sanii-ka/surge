"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { ContactForm } from "@/components/ContactForm";
import { CloseIcon } from "@/components/Icons";

type OpenOptions = {
  solution?: string;
  request?: string;
};

type ToastState = {
  message: string;
} | null;

type ProjectModalContextValue = {
  openProjectModal: (options?: OpenOptions) => void;
  closeProjectModal: () => void;
};

const ProjectModalContext = createContext<ProjectModalContextValue | null>(null);

const EXIT_DURATION_MS = 240;

export function ProjectModalProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<OpenOptions>({});
  const [formKey, setFormKey] = useState(0);
  const [toast, setToast] = useState<ToastState>(null);

  const closeTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const finishClose = useCallback(() => {
    setMounted(false);
    document.body.style.overflow = "";
    lastFocusedRef.current?.focus?.();
    lastFocusedRef.current = null;
  }, []);

  const closeProjectModal = useCallback(() => {
    if (!mounted) return;
    setOpen(false);
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      finishClose();
    } else {
      closeTimerRef.current = window.setTimeout(finishClose, EXIT_DURATION_MS);
    }
  }, [finishClose, mounted]);

  const openProjectModal = useCallback((nextOptions: OpenOptions = {}) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (!mounted && document.activeElement instanceof HTMLElement) {
      lastFocusedRef.current = document.activeElement;
    }
    setOptions(nextOptions);
    setFormKey((k) => k + 1);
    setMounted(true);
    document.body.style.overflow = "hidden";
    // Wait one animation frame so the initial closed state transitions smoothly in
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setOpen(true);
      });
    });
  }, [mounted]);

  const handleSuccess = useCallback(
    (summary: { name: string; method: string }) => {
      closeProjectModal();
      setToast({
        message: `Thank you, ${summary.name}. Your enquiry was saved and we will reply via ${summary.method}.`,
      });
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 6000);
    },
    [closeProjectModal]
  );

  useEffect(() => {
    if (!mounted) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeProjectModal();
      }
    }

    const focusTimer = window.setTimeout(() => {
      dialogRef.current
        ?.querySelector<HTMLElement>("input:not([tabindex='-1']), select, textarea, button")
        ?.focus();
    }, 60);

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mounted, closeProjectModal]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <ProjectModalContext.Provider value={{ openProjectModal, closeProjectModal }}>
      {children}

      {mounted && (
        <div
          className={`modal-backdrop ${open ? "is-open" : "is-closing"}`}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeProjectModal();
          }}
        >
          <div
            ref={dialogRef}
            className={`modal-dialog ${open ? "is-open" : "is-closing"}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <div className="modal-header">
              <div>
                <span className="section-label" style={{ marginBottom: 4 }}>
                  Discuss a project
                </span>
                <h2 id="project-modal-title" className="modal-title">
                  Tell us the outcome you need.
                </h2>
                <p className="muted text-small" style={{ margin: 0 }}>
                  Your enquiry is saved securely for review and follow-up via your chosen contact
                  method. Please omit patient details, passwords and payment information.
                </p>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close project enquiry form"
                onClick={closeProjectModal}
              >
                <CloseIcon />
              </button>
            </div>

            <div className="modal-body">
              <ContactForm
                key={formKey}
                initialSolution={options.solution ?? ""}
                initialRequest={options.request ?? "Discuss a project"}
                compact
                onSuccess={handleSuccess}
              />
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="modal-toast panel-animate" role="status" aria-live="polite">
          <span>{toast.message}</span>
          <button
            type="button"
            className="modal-toast-close"
            aria-label="Dismiss confirmation"
            onClick={() => setToast(null)}
          >
            <CloseIcon />
          </button>
        </div>
      )}
    </ProjectModalContext.Provider>
  );
}

export function useProjectModal() {
  const ctx = useContext(ProjectModalContext);
  if (!ctx) {
    throw new Error("useProjectModal must be used inside ProjectModalProvider");
  }
  return ctx;
}

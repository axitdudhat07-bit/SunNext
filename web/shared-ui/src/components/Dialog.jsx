import { useEffect } from "react";

export default function Dialog({
  open,
  title,
  children,
  onClose
}) {
  useEffect(() => {
    if (!open) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        onClose?.();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="sunnext-dialog-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose?.();
        }
      }}
    >
      <div
        className="sunnext-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="sunnext-dialog-header">
          <h2>{title}</h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
          >
            ×
          </button>
        </div>

        <div>{children}</div>
      </div>
    </div>
  );
}
import { useEffect, useId, useRef, type ReactNode } from "react";

/**
 * A modal sheet on the native <dialog>: bottom sheet on phones, centred dialog on wider screens.
 * Focus moves in and is trapped by the browser; Esc and the Close button call onClose; focus returns to the opener.
 */
export function Sheet({
  open,
  onClose,
  title,
  children,
  actions,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby={`${id}-t`}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        // a click on the backdrop (the dialog element itself, outside the panel) closes
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sheet-panel">
        <div className="sheet-head">
          <h2 id={`${id}-t`} className="sheet-title">
            {title}
          </h2>
          <button type="button" className="btn btn-ghost btn-sm sheet-close" onClick={onClose}>
            Close
          </button>
        </div>
        <div className="sheet-body">{children}</div>
        {actions && <div className="sheet-actions">{actions}</div>}
      </div>
    </dialog>
  );
}

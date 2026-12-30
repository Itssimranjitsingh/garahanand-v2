'use client';

const showModal = (dialog: HTMLDialogElement | null) => {
  if (dialog && !dialog.open) {
    dialog.showModal();
  }
};

/**
 * Modal built on the native `<dialog>`, which provides focus trapping, Escape to close and focus return.
 * Mount it to open; unmount it in `onClose`.
 *
 * @param props Dialog content, labels and close handler.
 * @returns The opened modal dialog.
 */
export function Dialog(props: {
  labelledBy: string;
  closeLabel: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions -- Escape already closes a native modal dialog.
    <dialog
      ref={showModal}
      aria-labelledby={props.labelledBy}
      onClose={props.onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          event.currentTarget.close();
        }
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto overscroll-contain rounded-sm bg-vellum text-charcoal backdrop:bg-ink/85"
    >
      <form
        method="dialog"
        className="sticky top-0 z-10 flex justify-end bg-vellum px-5 py-3 sm:px-8"
      >
        <button
          type="submit"
          className="min-h-11 cursor-pointer rounded-sm border border-charcoal/30 px-5 text-base transition-colors duration-300 hover:bg-charcoal/5"
        >
          {props.closeLabel}
        </button>
      </form>
      <div className="px-5 pt-2 pb-10 sm:px-8">{props.children}</div>
    </dialog>
  );
}

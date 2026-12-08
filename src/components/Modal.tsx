import * as React from "react";
import { useEffect, useRef } from "react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
};

const Modal = ({ open, onClose, title, children }: ModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && onClose()}
      className="border-divider rounded-button fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-lg border bg-gray-900 p-6 shadow-xl backdrop:bg-gray-950/75 backdrop:backdrop-blur-sm"
    >
      <h2 className="mb-4 text-xl font-semibold text-white">{title}</h2>

      <div className="text-gray-300">{children}</div>
    </dialog>
  );
};

export default Modal;

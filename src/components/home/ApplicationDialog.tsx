"use client";

import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { ApplicationForm } from "@/components/home/ApplicationForm";

export function ApplicationDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    function openDialog(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest<HTMLAnchorElement>('a[href="/#apply"], a[href="#apply"]');
      if (!link) return;

      event.preventDefault();
      dialogRef.current?.showModal();
    }

    document.addEventListener("click", openDialog);
    return () => document.removeEventListener("click", openDialog);
  }, []);

  function closeDialog() {
    dialogRef.current?.close();
  }

  return (
    <dialog
      ref={dialogRef}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-[28px] border border-primary/15 bg-background p-0 shadow-[0_32px_80px_rgba(0,0,0,0.35)] backdrop:bg-primary/80 backdrop:backdrop-blur-sm"
      aria-labelledby="application-dialog-heading"
      onClick={(event) => {
        if (event.target === event.currentTarget) closeDialog();
      }}
    >
      <div className="relative p-4 sm:p-6">
        <button
          type="button"
          onClick={closeDialog}
          className="absolute right-5 top-5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-primary shadow-sm transition hover:-translate-y-0.5 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          aria-label="Close application form"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <ApplicationForm />
      </div>
    </dialog>
  );
}

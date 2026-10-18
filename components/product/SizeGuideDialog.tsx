"use client";

import { useRef } from "react";
import { SizeTable } from "./SizeTable";

export function SizeGuideDialog({ fit }: { fit: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className="text-xs text-stone-dark underline underline-offset-4 hover:text-ink"
      >
        Size guide
      </button>
      <dialog
        ref={ref}
        aria-label="Size guide"
        className="m-auto w-[min(40rem,calc(100%-2rem))] bg-bone p-0 text-ink backdrop:bg-ink/50 backdrop:backdrop-blur-[2px]"
        onClick={(e) => e.target === ref.current && ref.current?.close()}
      >
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="eyebrow text-stone-dark">Size guide</p>
              <p className="mt-3 text-sm leading-relaxed">{fit}</p>
            </div>
            <button onClick={() => ref.current?.close()} className="eyebrow shrink-0" autoFocus>
              Close
            </button>
          </div>
          <div className="mt-6">
            <SizeTable />
          </div>
        </div>
      </dialog>
    </>
  );
}

"use client";

import type { PropsWithChildren } from "react";

import { dispatchEventOnCanvas } from "@/app/utils/handleEvent";

type Props = PropsWithChildren<{
  id: string;
  className: string;
}>;

export default function CanvasClickContainer({ id, className, children }: Props) {
  return (
    <div id={id} className={className} onClick={dispatchEventOnCanvas}>
      {children}
    </div>
  );
}

"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Modal({
  open,
  onOpenChange,
  trigger,
  children
}: {
  open?: boolean;
  onOpenChange?: (o: boolean) => void;
  trigger?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger ? <Dialog.Trigger asChild>{trigger}</Dialog.Trigger> : null}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/60 data-[state=open]:animate-in data-[state=closed]:animate-out" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-full max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-lg border bg-white p-6 shadow-lg max-h-[85vh] overflow-y-auto">
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function ModalHeader({
  title,
  description
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
}) {
  return (
    <div className="mb-4">
      <Dialog.Title className="text-lg font-semibold">{title}</Dialog.Title>
      {description ? (
        <Dialog.Description className="mt-1 text-sm text-gray-500">
          {description}
        </Dialog.Description>
      ) : null}
    </div>
  );
}

export function ModalClose({
  className
}: {
  className?: string;
}) {
  return (
    <Dialog.Close
      className={cn(
        "absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-gray-100",
        className
      )}
      aria-label="Close"
    >
      <X className="h-4 w-4" />
    </Dialog.Close>
  );
}



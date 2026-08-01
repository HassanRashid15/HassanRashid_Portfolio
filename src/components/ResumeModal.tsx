'use client';

import { useEffect } from "react";
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerFooter, DrawerClose } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Download, X } from "lucide-react";
import { useScrollContext } from "@/components/SmoothScrollProvider";
import { useResumeModalContext } from "@/components/ResumeModalContext";
import "@/styles/calypso-button.css";

interface ResumeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ResumeModal({ open, onOpenChange }: ResumeModalProps) {
  const { lenis } = useScrollContext();
  const { setIsResumeModalOpen } = useResumeModalContext();

  useEffect(() => {
    setIsResumeModalOpen(open);
  }, [open, setIsResumeModalOpen]);

  useEffect(() => {
    if (!open) return undefined;

    const scrollY = lenis ? lenis.scroll : window.scrollY;
    document.documentElement.classList.add("modal-open");
    document.body.classList.add("modal-open");
    lenis?.stop();

    return () => {
      document.documentElement.classList.remove("modal-open");
      document.body.classList.remove("modal-open");
      if (lenis) {
        lenis.start();
        lenis.scrollTo(scrollY, { immediate: true });
      } else {
        window.scrollTo(0, scrollY);
      }
    };
  }, [open, lenis]);

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="flex h-[92dvh] max-h-[92dvh] flex-col border-white/10 bg-white/5 backdrop-blur-xl">
        <DrawerHeader className="shrink-0 border-b border-white/10 bg-white/5 p-4 sm:p-6 flex flex-row items-center justify-between space-y-0">
          <div>
            <DrawerTitle className="text-xl font-semibold text-white">
              Resume<span className="text-primary">.</span>
            </DrawerTitle>
            <p className="text-white/70 text-sm mt-1">Preview Hassan Rashid's CV</p>
          </div>
          <DrawerClose asChild>
            <button
              className="rounded-md p-2 text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </DrawerClose>
        </DrawerHeader>

        <div className="relative min-h-0 flex-1 overflow-hidden bg-black/50">
          <iframe
            src="/api/resume"
            title="Resume Preview"
            className="absolute inset-0 h-full w-full border-0 bg-white"
          />
        </div>

        <DrawerFooter className="shrink-0 border-t border-white/10 bg-white/5 p-4 sm:p-6">
          <Button
            variant="ghost"
            className="w-full button--calypso cursor-pointer"
            onClick={() => window.open("/api/resume", "_blank")}
          >
            <span>
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </span>
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

'use client';

import { useState, useEffect } from "react";
import { CheckCircle2, Loader2, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/sonner";
import { useScrollContext } from "@/components/SmoothScrollProvider";
import "@/components/CaseStudyModal.css";

type PreviewProject = {
  id: string;
  title: string;
  description: string;
  image: string;
  logo?: string | null;
};

type RequestPreviewModalProps = {
  project: PreviewProject;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function RequestPreviewModal({
  project,
  open,
  onOpenChange,
}: RequestPreviewModalProps) {
  const { lenis } = useScrollContext();
  const [requestName, setRequestName] = useState("");
  const [requestEmail, setRequestEmail] = useState("");
  const [requestPhone, setRequestPhone] = useState("");
  const [requestOrganization, setRequestOrganization] = useState("");
  const [requestMessage, setRequestMessage] = useState("");
  const [requestHpField, setRequestHpField] = useState(""); // honeypot
  const [requestSubmitting, setRequestSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successOpen, setSuccessOpen] = useState(false);
  const [submittedSnapshot, setSubmittedSnapshot] = useState<{
    name: string;
    email: string;
    projectTitle: string;
  } | null>(null);
  const [formErrors, setFormErrors] = useState<{ name?: string; email?: string }>({});
  const [successCountdown, setSuccessCountdown] = useState(5);

  const isAnyModalOpen = open || successOpen;

  useEffect(() => {
    if (!isAnyModalOpen) return undefined;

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
  }, [isAnyModalOpen, lenis]);

  useEffect(() => {
    if (!successOpen) {
      setSuccessCountdown(5);
      return;
    }

    setSuccessCountdown(5);
    const closeTimer = setTimeout(() => setSuccessOpen(false), 5000);
    const tickTimer = setInterval(() => {
      setSuccessCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => {
      clearTimeout(closeTimer);
      clearInterval(tickTimer);
    };
  }, [successOpen]);

  const resetForm = () => {
    setRequestName("");
    setRequestEmail("");
    setRequestPhone("");
    setRequestOrganization("");
    setRequestMessage("");
    setRequestHpField("");
    setFormErrors({});
    setSubmitError(null);
  };

  const validateForm = () => {
    const errors: { name?: string; email?: string } = {};

    if (!requestName.trim()) {
      errors.name = "Name is required";
    }

    if (!requestEmail.trim()) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(requestEmail)) {
      errors.email = "Please enter a valid email";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();

    // Honeypot — quiet success for bots
    if (requestHpField.trim()) {
      onOpenChange(false);
      resetForm();
      setSubmittedSnapshot({
        name: requestName.trim() || "Visitor",
        email: requestEmail.trim() || "bot@example.com",
        projectTitle: project.title,
      });
      setSuccessOpen(true);
      return;
    }

    if (!validateForm() || requestSubmitting) return;

    setRequestSubmitting(true);
    setSubmitError(null);

    const composedMessage = [
      requestOrganization.trim() ? `Organization: ${requestOrganization.trim()}` : "",
      requestMessage.trim(),
    ]
      .filter(Boolean)
      .join("\n\n");

    try {
      const response = await fetch("/api/request-preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId: project.id,
          projectTitle: project.title,
          projectDescription: project.description,
          projectImage: project.image,
          name: requestName.trim(),
          email: requestEmail.trim(),
          phone: requestPhone.trim(),
          organization: requestOrganization.trim(),
          message: composedMessage,
          hp_field: requestHpField,
        }),
      });

      const raw = await response.text();
      let result: { error?: string; success?: boolean } = {};
      try {
        result = raw ? JSON.parse(raw) : {};
      } catch {
        throw new Error(
          response.ok
            ? "Invalid response from preview request service"
            : `Preview request service unavailable (${response.status})`,
        );
      }

      if (!response.ok) {
        throw new Error(result.error || "Failed to send request");
      }

      setSubmittedSnapshot({
        name: requestName.trim(),
        email: requestEmail.trim(),
        projectTitle: project.title,
      });

      onOpenChange(false);
      resetForm();
      setSuccessOpen(true);
      toast.success("Preview request sent", {
        description: "Check your inbox for a confirmation email.",
      });
    } catch (error) {
      console.error("Failed to submit preview request", error);
      const message =
        error instanceof Error
          ? error.message
          : "Could not send your request. Please try again.";
      setSubmitError(message);
      toast.error("Could not send request", { description: message });
    } finally {
      setRequestSubmitting(false);
    }
  };

  const handleRequestModalChange = (nextOpen: boolean) => {
    if (!requestSubmitting) {
      onOpenChange(nextOpen);
      if (!nextOpen) {
        setSubmitError(null);
      }
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={handleRequestModalChange} modal>
        <DialogContent
          data-lenis-prevent
          aria-describedby={undefined}
          className="max-w-lg w-[calc(100vw-1rem)] max-h-[85vh] sm:max-h-[90vh] glass py-6 flex flex-col gap-0 overflow-hidden border-white/80 bg-transparent rounded-none"
          onPointerDownOutside={(e) => e.preventDefault()}
        >
          <DialogHeader className="flex-shrink-0 left-0">
            <DialogTitle className="text-xl md:text-xl p-3 font-bold text-white">
              <span>Request Live Preview</span>
            </DialogTitle>
          </DialogHeader>

          <div
            className="modal-content-scroll min-h-0 flex-1 overflow-y-auto overscroll-y-contain space-y-5"
            style={{ paddingTop: "3rem", paddingBottom: "1rem" }}
            data-lenis-prevent
            data-lenis-prevent-wheel
            onWheel={(e) => e.stopPropagation()}
          >
            <span className="text-xs md:text-lg font-semibold text-white">
              {project.title}
            </span>
            {project.logo && (
              <div className="flex justify-center mb-4">
                <img src={project.logo}
                  alt={`${project.title} logo`}
                  width={96}
                  height={96}
                  className="h-24 w-auto object-contain"
                />
              </div>
            )}
            <div className="rounded-xl overflow-hidden border border-border/60 bg-muted/20 aspect-video flex items-center justify-center relative">
              <img src={project.image} alt="" style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover"}} className="object-cover" />
            </div>

            <form className="space-y-4 relative" onSubmit={(e) => e.preventDefault()}>
              <div
                aria-hidden="true"
                className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden opacity-0"
              >
                <Label htmlFor="preview-hp-field">Leave blank</Label>
                <Input
                  id="preview-hp-field"
                  name="hp_field"
                  tabIndex={-1}
                  autoComplete="off"
                  value={requestHpField}
                  onChange={(e) => setRequestHpField(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-1">
                <div>
                  <Label htmlFor="preview-name" className="text-white/80 text-sm">
                    Name
                  </Label>
                  <Input
                    id="preview-name"
                    name="name"
                    autoComplete="name"
                    required
                    placeholder="Your full name"
                    value={requestName}
                    onChange={(e) => {
                      setRequestName(e.target.value);
                      if (formErrors.name) {
                        setFormErrors({ ...formErrors, name: undefined });
                      }
                    }}
                    className="mt-1 bg-background/60 border-border/60 text-white placeholder:text-white/40 focus:border-transparent focus:outline-none"
                  />
                  {formErrors.name && (
                    <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="preview-email" className="text-white/80 text-sm">
                    Email
                  </Label>
                  <Input
                    id="preview-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@example.com"
                    value={requestEmail}
                    onChange={(e) => {
                      setRequestEmail(e.target.value);
                      if (formErrors.email) {
                        setFormErrors({ ...formErrors, email: undefined });
                      }
                    }}
                    className="mt-1 bg-background/60 border-border/60 text-white placeholder:text-white/40 focus:border-transparent focus:outline-none"
                  />
                  {formErrors.email && (
                    <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-2">
                <div>
                  <Label htmlFor="preview-phone" className="text-white/80 text-sm">
                    Phone (optional)
                  </Label>
                  <Input
                    id="preview-phone"
                    placeholder="With country code"
                    value={requestPhone}
                    onChange={(e) => setRequestPhone(e.target.value)}
                    className="mt-1 bg-background/60 border-border/60 text-white placeholder:text-white/40 focus:border-transparent focus:outline-none"
                  />
                </div>
                <div>
                  <Label htmlFor="preview-company" className="text-white/80 text-sm">
                    Organization (optional)
                  </Label>
                  <Input
                    id="preview-company"
                    placeholder="Company or team name"
                    value={requestOrganization}
                    onChange={(e) => setRequestOrganization(e.target.value)}
                    className="mt-1 bg-background/60 border-border/60 text-white placeholder:text-white/40 focus:border-transparent focus:outline-none"
                  />
                </div>
              </div>

              <div className="p-2">
                <Label htmlFor="preview-message" className="text-white/80 text-sm p-2">
                  Project context (optional)
                </Label>
                <Textarea
                  id="preview-message"
                  rows={3}
                  placeholder="Share how you plan to use the dashboard or any specific scenarios you'd like to see."
                  value={requestMessage}
                  onChange={(e) => setRequestMessage(e.target.value)}
                  className="mt-1 bg-background/60 border-border/60 text-white placeholder:text-white/40 focus:border-transparent focus:outline-none"
                />
              </div>

              {submitError && (
                <p className="text-xs text-red-400">{submitError}</p>
              )}
            </form>
          </div>

          <DialogFooter className="flex-shrink-0 mt-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
            <p className="text-xs text-white/50 sm:text-left text-center">
              Your details are used only to respond to this request.
            </p>
            <div className="transition-transform duration-150 active:scale-95">
              <Button
                type="button"
                className="min-w-[160px] relative overflow-hidden"
                disabled={requestSubmitting}
                onClick={handleSubmit}
              >
                {requestSubmitting ? (
                  <span className="inline-flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </span>
                ) : (
                  <span>Send Request</span>
                )}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={successOpen} onOpenChange={setSuccessOpen} modal>
        <DialogContent
          data-lenis-prevent
          aria-describedby={undefined}
          className="max-w-[440px] w-[calc(100%-2rem)] p-0 overflow-hidden gap-0 border border-white/10 bg-[#0b0b0b] rounded-xl sm:rounded-xl [&>button]:hidden"
        >
          <div className="relative flex items-center justify-center bg-primary px-4 py-3.5 pr-12">
            <h2 className="text-base sm:text-lg font-bold text-white text-center leading-snug">
              Request Submitted Successfully
            </h2>
            <button
              type="button"
              aria-label="Close success dialog"
              onClick={() => setSuccessOpen(false)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-white/90 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="px-5 sm:px-6 py-6 text-center">
            <div className="mx-auto mb-5 w-[72px] h-[72px] rounded-full bg-primary/20 ring-1 ring-primary/40 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-primary" />
            </div>

            {submittedSnapshot && (
              <div className="text-sm sm:text-[15px] text-white/85 leading-relaxed space-y-3">
                <p>
                  Hi{" "}
                  <span className="text-white font-semibold">{submittedSnapshot.name}</span>,
                  your request for{" "}
                  <span className="text-primary font-semibold">
                    {submittedSnapshot.projectTitle}
                  </span>{" "}
                  has been submitted successfully.
                </p>
                <p>
                  Our admin will contact you soon at{" "}
                  <span className="text-white font-medium break-all">
                    {submittedSnapshot.email}
                  </span>
                  .
                </p>
              </div>
            )}

            <p className="mt-4 text-xs text-white/45">
              Closing in {successCountdown}s
            </p>

            <Button
              type="button"
              className="mt-4 w-full h-11 text-base font-semibold"
              onClick={() => setSuccessOpen(false)}
            >
              Got it
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitIdea } from "@/lib/requests";
import { cn } from "@/lib/utils";

export type OpinionSubmissionType = "op-ed" | "letter";

const LETTER_WORD_LIMIT = 250;

const TYPES: {
  value: OpinionSubmissionType;
  label: string;
  submissionType: string;
  hint: string;
}[] = [
  {
    value: "op-ed",
    label: "Op-Ed",
    submissionType: "Op-Ed",
    hint: "A signed argument on something timely and relevant to Babcock. Up to three signatories. Not a pitch for an upcoming event.",
  },
  {
    value: "letter",
    label: "Letter to the Editor",
    submissionType: "Letter to the Editor",
    hint: `Under ${LETTER_WORD_LIMIT} words, answering something The Torch published: an opinion piece we ran, or how we covered a story. If you want to argue about the subject itself, write an op-ed.`,
  },
];

const countWords = (text: string) =>
  text.trim() ? text.trim().split(/\s+/).length : 0;

interface OpinionSubmissionProps {
  trigger: React.ReactNode;
  defaultType?: OpinionSubmissionType;
  /** Prefills which Torch piece a letter responds to. */
  respondsTo?: string;
}

/**
 * Submit Your Opinion: op-eds and letters to the editor. Both must be
 * signed by an individual; letters also say which piece they answer.
 */
const OpinionSubmission = ({
  trigger,
  defaultType = "op-ed",
  respondsTo = "",
}: OpinionSubmissionProps) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState<OpinionSubmissionType>(defaultType);
  const [form, setForm] = useState({
    name: "",
    contact: "",
    signatories: "",
    respondsTo,
    headline: "",
    body: "",
  });

  const isLetter = type === "letter";
  const words = countWords(form.body);
  const current = TYPES.find((t) => t.value === type)!;

  const update = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    if (!form.name.trim() || !form.contact.trim()) {
      toast.error("Opinion pieces must be signed: add your name and contact.");
      return;
    }
    if (isLetter && !form.respondsTo.trim()) {
      toast.error("Tell us which Torch piece your letter responds to.");
      return;
    }
    if (!form.headline.trim() || !form.body.trim()) {
      toast.error("Please add a headline and your piece.");
      return;
    }
    if (isLetter && words > LETTER_WORD_LIMIT) {
      toast.error(`Letters run under ${LETTER_WORD_LIMIT} words.`);
      return;
    }

    const details = [
      isLetter ? `Responds to: ${form.respondsTo}` : null,
      !isLetter && form.signatories.trim()
        ? `Other signatories: ${form.signatories}`
        : null,
      `Words: ${words}`,
      "",
      form.body,
    ]
      .filter((line) => line !== null)
      .join("\n");

    const data = new FormData();
    data.append("submissionType", current.submissionType);
    data.append("name", form.name);
    data.append("contact", form.contact);
    data.append(
      "summary",
      isLetter && !/^to the editor:/i.test(form.headline)
        ? `To The Editor: ${form.headline}`
        : form.headline,
    );
    data.append("details", details);

    setLoading(true);
    const { error } = await submitIdea(data);
    setLoading(false);

    if (error) {
      toast.error("Failed to submit. Please try again.");
      return;
    }

    toast.success(
      isLetter
        ? "Letter received. The opinions team will be in touch."
        : "Op-ed received. The opinions team will be in touch.",
    );
    setForm({ name: "", contact: "", signatories: "", respondsTo, headline: "", body: "" });
    setOpen(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (next) setType(defaultType);
        setOpen(next);
      }}
    >
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Submit your opinion</DialogTitle>
          <DialogDescription>
            Opinion pieces are signed. We do not publish anonymous pieces or
            letters from organisations.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label>What are you submitting?</Label>
            <div className="grid grid-cols-2 gap-2" role="radiogroup">
              {TYPES.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  role="radio"
                  aria-checked={type === t.value}
                  onClick={() => setType(t.value)}
                  className={cn(
                    "border px-3 py-2 text-sm font-medium transition-colors cursor-pointer",
                    type === t.value
                      ? "border-gold text-gold"
                      : "border-border text-muted-foreground hover:text-foreground",
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">{current.hint}</p>
          </div>

          {isLetter && (
            <div className="grid gap-2">
              <Label htmlFor="op-responds">
                Which Torch piece does this respond to?
              </Label>
              <Input
                id="op-responds"
                name="respondsTo"
                placeholder="Headline or link of the article"
                value={form.respondsTo}
                onChange={update}
              />
            </div>
          )}

          <div className="grid gap-2">
            <Label htmlFor="op-name">Your name</Label>
            <Input
              id="op-name"
              name="name"
              placeholder="As it should appear in print"
              value={form.name}
              onChange={update}
            />
          </div>

          {!isLetter && (
            <div className="grid gap-2">
              <Label
                htmlFor="op-signatories"
                className="flex items-center justify-between"
              >
                Other signatories
                <span className="text-xs text-muted-foreground font-normal">
                  Optional, up to two
                </span>
              </Label>
              <Input
                id="op-signatories"
                name="signatories"
                placeholder="Names of co-authors"
                value={form.signatories}
                onChange={update}
              />
            </div>
          )}

          <div className="grid gap-2">
            <Label htmlFor="op-contact">How to reach you</Label>
            <Input
              id="op-contact"
              name="contact"
              placeholder="Email or WhatsApp, for the editor only"
              value={form.contact}
              onChange={update}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="op-headline">Headline</Label>
            <Input
              id="op-headline"
              name="headline"
              placeholder={
                isLetter ? "To The Editor: On ..." : "Your argument in one line"
              }
              value={form.headline}
              onChange={update}
            />
          </div>

          <div className="grid gap-2">
            <Label
              htmlFor="op-body"
              className="flex items-center justify-between"
            >
              {isLetter ? "Your letter" : "Your op-ed"}
              <span
                className={cn(
                  "text-xs font-normal",
                  isLetter && words > LETTER_WORD_LIMIT
                    ? "text-destructive"
                    : "text-muted-foreground",
                )}
              >
                {words} {isLetter ? `/ ${LETTER_WORD_LIMIT} ` : ""}words
              </span>
            </Label>
            <Textarea
              id="op-body"
              name="body"
              value={form.body}
              onChange={update}
              className="min-h-40"
            />
          </div>
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" className="rounded-full">
              Cancel
            </Button>
          </DialogClose>
          <Button
            className="bg-gold text-white hover:bg-gold/90 rounded-full"
            onClick={submit}
            disabled={loading}
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Submit"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default OpinionSubmission;

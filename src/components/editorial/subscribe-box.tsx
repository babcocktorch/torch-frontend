"use client";

import Image from "next/image";
import { useState } from "react";
import { Loader2, Mail } from "lucide-react";
import { toast } from "sonner";
import { IMAGES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Posts an address to the newsletter list and reports the outcome. */
export const useSubscribe = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const subscribe = async (): Promise<boolean> => {
    const trimmed = email.trim();

    if (!trimmed) {
      toast.error("Please enter your email address.");
      return false;
    }
    if (!EMAIL_REGEX.test(trimmed)) {
      toast.error("Please enter a valid email address.");
      return false;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });

      if (res.status === 409) {
        toast.info("You're already subscribed!");
        setEmail("");
        return true;
      }
      if (!res.ok) {
        toast.error("Something went wrong. Please try again.");
        return false;
      }

      toast.success("You're subscribed! Welcome to The Torch.");
      setEmail("");
      return true;
    } catch {
      toast.error("Something went wrong. Please try again.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { email, setEmail, loading, subscribe };
};

/**
 * "Get The Torch in your inbox." Text-column width, accent border, the
 * torch watermarked behind it and bleeding off the right edge.
 */
const SubscribeBox = ({ className }: { className?: string }) => {
  const { email, setEmail, loading, subscribe } = useSubscribe();

  return (
    <aside
      className={cn(
        "relative overflow-hidden border border-gold px-5 py-7 sm:px-8 not-prose",
        className,
      )}
    >
      <Image
        src={IMAGES.torch_motif.src}
        width={IMAGES.torch_motif.width}
        height={IMAGES.torch_motif.height}
        alt=""
        aria-hidden
        className="absolute -right-16 top-1/2 -translate-y-1/2 w-64 h-auto opacity-[0.12] pointer-events-none select-none"
      />

      <form
        className="relative flex flex-col items-center gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          subscribe();
        }}
      >
        <p className="font-miller text-xl sm:text-2xl text-gold text-center">
          Get The Torch in your inbox.
        </p>
        <div className="flex w-full max-w-md">
          <label htmlFor="subscribe-box-email" className="sr-only">
            Email address
          </label>
          <input
            id="subscribe-box-email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="min-w-0 flex-1 border border-r-0 border-input bg-background px-3 py-2 text-sm outline-none focus:border-gold"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 bg-gold px-4 py-2 text-sm font-semibold text-white hover:bg-gold/90 disabled:opacity-70 cursor-pointer"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Mail className="w-4 h-4" />
            )}
            Sign up
          </button>
        </div>
      </form>
    </aside>
  );
};

export default SubscribeBox;

"use client";

import { BiLogoWhatsapp } from "react-icons/bi";
import { FaXTwitter } from "react-icons/fa6";
import { SharePostProps } from "@/lib/types";
import { cn } from "@/lib/utils";

const SIMULATION_PREFIX = "BIMUN26 International Press Committee simulation —";

/** Share buttons, WhatsApp first: it is where this readership shares. */
export const ShareButtons = ({
  title,
  url,
  description,
  isSimulation,
  prefix,
  size = "md",
}: SharePostProps & { size?: "sm" | "md" }) => {
  const whatsappPrefix =
    prefix ??
    (isSimulation ? SIMULATION_PREFIX : "Check out this post from The Babcock Torch:");
  const xPrefix =
    prefix ??
    (isSimulation ? SIMULATION_PREFIX : "Check out this post from @babcocktorch:");

  const options = [
    {
      icon: BiLogoWhatsapp,
      name: "WhatsApp",
      shareUrl: `https://api.whatsapp.com/send?text=${encodeURIComponent(
        `${whatsappPrefix}\n\n"${title}"${description ? `\n${description}` : ""}\n\n${url}`,
      )}`,
    },
    {
      icon: FaXTwitter,
      name: "X",
      shareUrl: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
        `${xPrefix}\n\n"${title}"\n\n${url}`,
      )}`,
    },
  ];

  return (
    <div className="flex items-center gap-2">
      {options.map((option) => (
        <button
          key={option.name}
          onClick={() =>
            window.open(
              option.shareUrl,
              "Social Share",
              "width=600,height=600,resizable=yes,scrollbars=yes,status=yes",
            )
          }
          title={`Share to ${option.name}`}
          aria-label={`Share to ${option.name}`}
          className={cn(
            "grid place-content-center rounded-md border cursor-pointer hover:border-gold hover:text-gold transition-colors",
            size === "sm" ? "w-9 h-9 text-lg" : "w-12 h-12 text-2xl",
          )}
        >
          <option.icon aria-hidden="true" />
        </button>
      ))}
    </div>
  );
};

const SharePost = (props: SharePostProps) => (
  <section className="border-b pb-6">
    <h3 className="lg:text-lg font-semibold tracking-tight mb-4">
      Share this post
    </h3>
    <ShareButtons {...props} />
  </section>
);

export default SharePost;

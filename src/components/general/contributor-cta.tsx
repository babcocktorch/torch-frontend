"use client";

import { cn } from "@/lib/utils";
import { IoArrowForward } from "react-icons/io5";
import IdeaSubmission from "./idea-submission";
import OpinionSubmission from "./opinion-submission";

interface ContributorCTAProps {
  className?: string;

  lineOne: string;
  lineTwo: string;
  description: string;
  buttonText: string;
  bgImage: string;
  href?: string;
  /** Open the opinion submission form instead of the story pitch form. */
  opinion?: boolean;
}

const ContributorCTA = ({
  className,
  lineOne,
  lineTwo,
  description,
  buttonText,
  bgImage,
  href,
  opinion,
}: ContributorCTAProps) => {
  const button = (
    <button className="inline-flex items-center gap-2 bg-gold text-white px-6 py-3 rounded-full font-medium hover:bg-gold/90 transition-colors group">
      {buttonText}
      <IoArrowForward className="group-hover:translate-x-1 transition-transform" />
    </button>
  );

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden text-background rounded-2xl",
        className
      )}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundPosition: "right -150px center",
        }}
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-black via-black/80 to-transparent" />
      {/* Content */}
      <div className="relative z-10 p-8 lg:p-10">
        <h2 className="font-miller text-white text-3xl lg:text-4xl xl:text-5xl font-semibold mb-3">
          {lineOne}
          <br />
          {lineTwo}
        </h2>
        <p className="text-white/80 text-base lg:text-lg mb-6 max-w-md">
          {description}
        </p>
        {href ? (
          <a
            href={href}
            className="inline-flex items-center gap-2 bg-gold text-white px-6 py-3 rounded-full font-medium hover:bg-gold/90 transition-colors group"
          >
            {buttonText}
            <IoArrowForward className="group-hover:translate-x-1 transition-transform" />
          </a>
        ) : opinion ? (
          <OpinionSubmission trigger={button} />
        ) : (
          <IdeaSubmission trigger={button} />
        )}
      </div>
    </div>
  );
};

export default ContributorCTA;

import Image from "next/image";
import { IMAGES } from "@/lib/constants";

/** Banner over BIMUN press-simulation pieces written by IPC delegates. */
export const SimulationBanner = () => (
    <div className="relative w-full overflow-hidden rounded-2xl bg-slate-900 text-white mb-10 shadow-lg border border-[#3157CC]/30 group">
      <div className="absolute inset-0 bg-linear-to-br from-[#3157CC]/40 via-transparent to-[#DC9814]/20 opacity-80 group-hover:opacity-100 transition-opacity duration-700"></div>

      <div className="absolute -top-24 -left-24 w-48 h-48 bg-[#3157CC] rounded-full mix-blend-screen filter blur-[3rem] opacity-50 animate-pulse"></div>
      <div className="absolute top-1/2 -right-12 w-32 h-32 bg-[#FFDC61] rounded-full mix-blend-screen filter blur-[3rem] opacity-30"></div>

      <div className="relative z-10 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-center sm:text-left">
          <div className="flex shrink-0 w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/5 backdrop-blur-md border border-white/20 items-center justify-center shadow-[0_0_15px_rgba(49,87,204,0.3)] overflow-hidden">
            <Image
              src={IMAGES.bimun_logo.src}
              alt="BIMUN Logo"
              width={64}
              height={64}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-slate-300 uppercase">
                International Press
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-miller font-semibold tracking-tight text-white">
              BIMUN26 Special Coverage
            </h2>
          </div>
        </div>

      </div>
    </div>
);

export const SimulationDisclaimer = () => (
  <div className="mt-10 border-t pt-6">
    <p className="text-xs text-muted-foreground/70 leading-relaxed italic">
      This article was produced by a delegate of the International Press
      Committee at BIMUN26, simulating international press coverage. It does
      not represent the named press organization or the editorial voice of
      The Babcock Torch.
    </p>
  </div>
);

import SubscribeBox from "./subscribe-box";
import { cn } from "@/lib/utils";

/**
 * Advertising slot. Until advertiser creative exists it carries a
 * subscribe house ad rather than an "Advertise here" banner.
 */
const AdSlot = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => (
  <div className={cn("w-full", className)}>
    <p className="text-center text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
      Advertisement
    </p>
    {children ?? <SubscribeBox />}
  </div>
);

export default AdSlot;

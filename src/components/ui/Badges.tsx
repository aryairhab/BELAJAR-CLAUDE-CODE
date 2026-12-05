import type { Availability } from "@/lib/types";
import { availabilityLabel } from "@/lib/format";
import { Check, Info } from "./Icons";

export function DemoBadge({ children = "Demo" }: { children?: string }) {
  return <span className="badge badge-demo">{children}</span>;
}

export function AvailabilityBadge({ value }: { value: Availability }) {
  const style = value === "available" ? "badge-ok" : value === "reserved" ? "badge-warn" : "badge-neutral";
  return (
    <span className={`badge ${style}`}>
      {value === "available" ? <Check width={14} height={14} /> : <Info width={14} height={14} />}
      {availabilityLabel[value]}
    </span>
  );
}

import { formatInr } from "@/lib/format";

type DonationProgressProps = {
  raisedInr: number;
  goalInr: number;
  supportersCount: number;
  labels: {
    raised: string;
    goal: string;
    supporters: string;
    fundedSuffix: string;
  };
};

export function DonationProgress({ raisedInr, goalInr, supportersCount, labels }: DonationProgressProps) {
  const pct = Math.min(100, Math.round((raisedInr / Math.max(1, goalInr)) * 100));

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-2 text-sm">
        <span className="font-semibold text-foreground">
          {formatInr(raisedInr)}{" "}
          <span className="font-normal text-muted-foreground">{labels.raised.toLowerCase()}</span>
        </span>
        <span className="text-xs font-medium text-primary">
          {pct}
          {labels.fundedSuffix}
        </span>
      </div>
      <div
        className="h-2.5 w-full overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${pct}${labels.fundedSuffix}`}
      >
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          {labels.goal}: {formatInr(goalInr)}
        </span>
        <span>
          {supportersCount} {labels.supporters}
        </span>
      </div>
    </div>
  );
}

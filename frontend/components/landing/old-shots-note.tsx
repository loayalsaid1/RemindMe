import { Camera } from "lucide-react";

export function OldShotsNote() {
  return (
    <p className="animate-soft-blink mt-4 flex items-center justify-center gap-2 text-center text-xs text-fog/70 sm:text-sm">
      <Camera className="h-3.5 w-3.5 shrink-0" aria-hidden />
      <span>
        Heads up - the screenshots are from an earlier design. The app has had a style refresh
        since.
      </span>
    </p>
  );
}

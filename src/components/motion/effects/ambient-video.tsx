"use client";

export function AmbientVideo({ src, poster, label }: { src: string; poster: string; label?: string }) {
  return (
    <video
      className="absolute inset-0 size-full object-cover"
      src={src}
      poster={poster}
      aria-label={label}
      autoPlay
      loop
      muted
      playsInline
    />
  );
}

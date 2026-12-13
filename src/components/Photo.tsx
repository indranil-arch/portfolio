import { useState } from "react";

/** Image with graceful loading + a neutral, replaceable placeholder if the file is missing. */
export function Photo({
  src, alt, className = "", eager = false, position = "center",
}: { src: string; alt: string; className?: string; eager?: boolean; position?: string }) {
  const [state, setState] = useState<"loading" | "ok" | "error">("loading");
  return (
    <div className={`relative overflow-hidden bg-ink-3 ${className}`}>
      {state !== "ok" && (
        <div
          className="absolute inset-0 grid place-items-center text-center p-4"
          style={{ background: "repeating-linear-gradient(135deg,#17171b,#17171b 14px,#1c1c21 14px,#1c1c21 28px)" }}
          role={state === "error" ? "img" : undefined}
          aria-label={state === "error" ? `Placeholder: ${alt}` : undefined}
        >
          {state === "error" && (
            <span className="eyebrow !text-[0.65rem]">
              Photo placeholder<br />
              <span className="normal-case tracking-normal opacity-70">add {src.replace("/photos/", "")}</span>
            </span>
          )}
        </div>
      )}
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setState("ok")}
        onError={() => setState("error")}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${state === "ok" ? "opacity-100" : "opacity-0"}`}
        style={{ objectPosition: position }}
      />
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

const logoSize = { width: 838, height: 324 };

interface LogoProps {
  primary?: string;
  secondary?: string;
  className?: string;
  /** Lighter lettering of the same mark, for the black footer */
  inverted?: boolean;
}

export function Logo({
  primary = "Farrayeh",
  secondary = "Law",
  className,
  inverted = false,
}: LogoProps) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center", className)}
      aria-label={`${primary} ${secondary} home`}
    >
      <Image
        src={inverted ? "/farrayeh-logo-footer.png" : "/farrayeh-logo.png"}
        alt="Farrayeh — Advocates & Legal Consultants"
        width={logoSize.width}
        height={logoSize.height}
        unoptimized
        className={cn(
          "w-auto bg-transparent object-contain",
          inverted ? "h-12 md:h-14" : "h-11 md:h-12",
        )}
        fetchPriority={inverted ? undefined : "high"}
      />
    </Link>
  );
}

/** Logo used inside page sections. `onDark` is the white lettering for blue panels. */
export function LogoMark({
  className,
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  return (
    <Image
      src={onDark ? "/farrayeh-logo-on-dark.png" : "/farrayeh-logo.png"}
      alt=""
      width={logoSize.width}
      height={logoSize.height}
      unoptimized
      className={cn("h-12 w-auto bg-transparent object-contain", className)}
      aria-hidden
    />
  );
}

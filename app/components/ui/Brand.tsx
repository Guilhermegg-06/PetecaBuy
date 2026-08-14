import Image from "next/image";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className={compact ? "brand brand--compact" : "brand"}>
      <Image
        className="brand__icon"
        src="/assets/logo/petecabuy-icon.png"
        width={56}
        height={56}
        priority
        alt=""
        aria-hidden="true"
      />
      <span className="brand__name">
        Peteca<span>Buy</span>
      </span>
    </span>
  );
}

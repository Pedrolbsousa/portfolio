import Image from "next/image";

export default function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="Pedro Lima — início">
      <Image className="brand-dark" src="/portfolio/logo-dark.webp" width={694} height={173} alt="" loading="eager" unoptimized />
      <Image className="brand-light" src="/portfolio/logo-light.webp" width={694} height={173} alt="" loading="eager" unoptimized />
    </a>
  );
}

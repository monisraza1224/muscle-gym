import Image from "next/image";

export default function Logo({ size = 48 }: { size?: number }) {
  return (
    <Image
      src="/logo.png"
      alt="MUSCLE GYM"
      width={size}
      height={size}
      className="object-contain"
    />
  );
}

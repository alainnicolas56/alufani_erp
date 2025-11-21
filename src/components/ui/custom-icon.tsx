import Image from "next/image";

interface CustomIconProps {
  src: string;
  alt: string;
  className?: string;
}

export function CustomIcon({
  src,
  alt,
  className = "h-5 w-5",
}: CustomIconProps) {
  return (
    <div className={`${className} relative flex items-center justify-center`}>
      <Image
        src={src}
        alt={alt}
        width={20}
        height={20}
        className="w-full h-full object-contain"
        style={{
          filter:
            "hue-rotate(var(--primary-hue, 0deg)) saturate(var(--primary-saturation, 100%)) brightness(var(--icon-brightness, 1))",
        }}
      />
    </div>
  );
}

import Image from 'next/image'

/** Snímek úvodní stránky šablony v tenkém rámu. */
export function Snimek({ src, alt, priorita = false, sizes = '(min-width: 1120px) 280px, 50vw' }: { src: string; alt: string; priorita?: boolean; sizes?: string }) {
  return (
    <div className="overflow-hidden rounded-lg border border-black/10 bg-white">
      <Image src={src} alt={alt} width={1280} height={900} sizes={sizes} priority={priorita} className="block h-auto w-full" />
    </div>
  )
}

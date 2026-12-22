import Image from 'next/image'

/** Snímek úvodní stránky šablony. */
export function Snimek({ src, alt, priorita = false, sizes = '(min-width: 1120px) 280px, 50vw' }: { src: string; alt: string; priorita?: boolean; sizes?: string }) {
  return <Image src={src} alt={alt} width={1280} height={900} sizes={sizes} priority={priorita} className="block h-auto w-full rounded-xl border border-linka" />
}

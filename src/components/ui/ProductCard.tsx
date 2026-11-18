type Props = { name: string; company: string; barcode: string; imageUrl?: string | null };

export function ProductCard({ name, company, barcode, imageUrl }: Props) {
  return (
    <div className="flex items-center gap-3.5 rounded-card bg-white p-3">
      <div className="size-14 shrink-0 overflow-hidden rounded-[14px] bg-photo">
        {imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element -- remote Open Food Facts image
          <img src={imageUrl} alt="" className="size-full object-cover" />
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-0.5">
        <p className="text-[13px] text-muted">{company}</p>
        <p className="text-[17px] leading-[1.25] font-bold">{name}</p>
        <p className="text-[13px] text-muted">UPC {barcode}</p>
      </div>
    </div>
  );
}

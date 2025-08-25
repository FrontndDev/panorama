export const Info = ({ className }: { className?: string }) => {
  return (
    <div
      className={`tablet-small:px-0 align-center tablet-small:gap-[18px] absolute top-0 right-0 bottom-0 flex h-[100dvh] w-[50vw] flex-col items-center justify-center gap-[8px] bg-[var(--color-primary)] px-[10px] text-center text-[var(--color-secondary-light)] ${className}`}
    >
      <div className="tablet-small:text-[10px] small-mobile:text-[8px] text-[6px] uppercase">
        subtitle
      </div>
      <div className="tablet-small:text-[16px] small-mobile:text-[14px] tablet-small:pt-[14px] text-[12px]">
        ВДОХНОВЛЁН ПРОШЛЫМ. СОЗДАН ДЛЯ БУДУЩЕГО.
      </div>
      <div className="tablet-small:text-[12px] small-mobile:text-[10px] tablet-small:w-[325px] text-[8px] uppercase">
        In ultricies fermentum aliquet. Pellentesque dui magna, condimentum non
        ullamcorper at, cursus in sem.
      </div>
    </div>
  )
}

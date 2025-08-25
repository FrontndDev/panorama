import { ResizePlusIcon } from '@/shared/ui/icons/resize-plus'
import { ResizeMinusIcon } from '@/shared/ui/icons/resize-minus'

export const ResizeParkingContent = () => {
  return (
    <div className="absolute top-0 right-0 bottom-0 m-auto flex h-fit flex-col gap-[13px] pb-[8px]">
      <ResizePlusIcon />
      <ResizeMinusIcon />
    </div>
  )
}

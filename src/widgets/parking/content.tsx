import parkingImage from '../../../public/images/parking-content.png'
import { ResizeParkingContent } from '@/features/resize-parking-content'

export const ParkingContent = () => {
  return (
    <div className="relative h-full w-full p-[5px] pr-[40px]">
      <img
        src={parkingImage.src}
        alt=""
        className="h-full max-h-[calc(100dvh-56px-75px-81px-60px)]"
      />

      <ResizeParkingContent />
    </div>
  )
}

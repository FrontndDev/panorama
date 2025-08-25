import { Button } from '@/shared/ui/button'
import { useParkingStore } from '@/views/parking'

export const ParkingHeader = () => {
  const { sections, selectedSection, setSelectedSection } = useParkingStore()

  return (
    <div className="desktop-small:pb-[21px] flex w-full justify-center gap-[12px] overflow-auto pb-[11px]">
      {sections.map((i) => (
        <Button
          size="small"
          variant={selectedSection === i ? 'primary' : 'bordered'}
          className="w-[137px] uppercase"
          key={i}
          onClick={() => setSelectedSection(i)}
        >
          Секция {i}
        </Button>
      ))}
    </div>
  )
}

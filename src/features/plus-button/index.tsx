import { Project } from '@/shared/api/types'

export const PlusButton = ({
  className,
  onClick,
  project,
}: {
  className?: string
  onClick?: () => void
  project: Project
}) => {
  return (
    <div
      className={`group flex items-center gap-[12px] ${className}`}
      onClick={(e) => {
        e.stopPropagation()
        onClick?.()
      }}
    >
      <div className="flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-full bg-[var(--color-primary-light)] transition-all group-hover:bg-[var(--color-primary)]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="17"
          height="17"
          viewBox="0 0 17 17"
          fill="none"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M8.54175 16.6162C7.78275 16.6162 7.16675 16.0002 7.16675 15.2412V1.80835C7.16675 1.04935 7.78275 0.43335 8.54175 0.43335C9.30075 0.43335 9.91675 1.04935 9.91675 1.80835V15.2412C9.91675 16.0002 9.30075 16.6162 8.54175 16.6162Z"
            fill="#F8F2F0"
          />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M15.2637 9.89868H1.81982C1.05899 9.89868 0.444824 9.28268 0.444824 8.52368C0.444824 7.76468 1.05899 7.14868 1.81982 7.14868H15.2637C16.0227 7.14868 16.6387 7.76468 16.6387 8.52368C16.6387 9.28268 16.0227 9.89868 15.2637 9.89868Z"
            fill="#F8F2F0"
          />
        </svg>
      </div>

      {/* Текстовый блок появляется только на hover всей группы */}
      <div className="text-primary-dark flex-col items-center justify-center gap-[2px] rounded-[12px] bg-[#F8F2F0CC] px-[33px] py-[12px] text-center text-[14px] whitespace-nowrap opacity-0 backdrop-blur-[4px] group-hover:opacity-100">
        <div>ЖК</div>
        <div>{project?.title}</div>
      </div>
    </div>
  )
}

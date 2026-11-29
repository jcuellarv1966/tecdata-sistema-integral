import { Inbox } from 'lucide-react'

export default function EmptyState({ icon: Icon = Inbox, image, title, description, action, compact = false }) {
  return (
    <div className={`flex flex-col items-center justify-center text-center ${compact ? 'py-4' : 'py-10'} gap-2`}>
      {image ? (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          width="480"
          height="360"
          loading="lazy"
          className="mb-1 h-24 w-auto rounded-control object-cover"
        />
      ) : (
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-surface text-brand">
          <Icon aria-hidden="true" className="h-6 w-6" />
        </span>
      )}
      {title && <p className="font-semibold text-ink">{title}</p>}
      {description && <p className="max-w-md text-sm text-muted">{description}</p>}
      {action}
    </div>
  )
}

export function TableEmpty({ colSpan = 1, title = 'Sin registros', description, image }) {
  return (
    <tr>
      <td colSpan={colSpan} className="empty-row">
        <EmptyState title={title} description={description} image={image} compact />
      </td>
    </tr>
  )
}

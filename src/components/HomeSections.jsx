import {
  DndContext,
  closestCenter,
} from "@dnd-kit/core"
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { useEffect, useState } from "react"

const STORAGE_KEY = "home_sections_order"

const defaultSections = [
  "Hero",
  "Features",
  "Testimonials",
  "CTA",
  "Footer",
]

function SortableItem({ id }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="px-3 py-2 bg-white text-black rounded shadow text-sm cursor-move"
    >
      {id}
    </div>
  )
}

const HomeSections = () => {
  const [sections, setSections] = useState(defaultSections)

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      setSections(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sections))
  }, [sections])

  const handleDragEnd = (event) => {
    const { active, over } = event
    if (!over || active.id === over.id) return

    setSections((items) => {
      const oldIndex = items.indexOf(active.id)
      const newIndex = items.indexOf(over.id)

      const updated = [...items]
      updated.splice(oldIndex, 1)
      updated.splice(newIndex, 0, active.id)
      return updated
    })
  }

  return (
    <DndContext
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={sections}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-2">
          {sections.map((section) => (
            <SortableItem key={section} id={section} />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  )
}

export default HomeSections

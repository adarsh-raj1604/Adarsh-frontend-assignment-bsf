import ReactFlow, { Background, Controls } from "reactflow"
import "reactflow/dist/style.css"

import { pages } from "../data/pageHierarchy"
import { getLayoutedElements } from "../utils/layout"
import HomeSections from "./HomeSections"

const FlowCanvas = () => {
  const nodes = pages.map((page) => ({
    id: page.id,
    data: {
      label:
        page.id === "home" ? (
          <div className="text-center">
            <div className="font-bold mb-2">Home</div>
            <HomeSections />
          </div>
        ) : (
          page.label
        ),
    },
    position: { x: 0, y: 0 },
    className:
      page.level === 1
        ? "bg-blue-500 text-white px-4 py-2 rounded"
        : page.level === 2
        ? "bg-green-500 text-white px-4 py-2 rounded"
        : "bg-gray-500 text-white px-4 py-2 rounded",
  }))

  const edges = pages
    .filter((p) => p.parent)
    .map((p) => ({
      id: `e-${p.parent}-${p.id}`,
      source: p.parent,
      target: p.id,
    }))

  const { nodes: layoutedNodes, edges: layoutedEdges } =
    getLayoutedElements(nodes, edges)

  const exportJSON = () => {
    const homeSections =
      JSON.parse(localStorage.getItem("home_sections_order")) || []

    const data = {
      pages,
      homeSections,
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    })

    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "page-structure.json"
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="h-screen w-screen relative overflow-hidden">
      <div className="absolute top-4 right-4 z-10">
        <button
          onClick={exportJSON}
          className="px-4 py-2 bg-black text-white rounded text-sm"
        >
          Export JSON
        </button>
      </div>

      <ReactFlow
        nodes={layoutedNodes}
        edges={layoutedEdges}
        fitView

        panOnDrag={false}      
        panOnScroll={true}     

        zoomOnScroll={false}   
        zoomOnPinch={true}     

        selectionOnDrag={false}
        preventScrolling={false}
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  )
}

export default FlowCanvas

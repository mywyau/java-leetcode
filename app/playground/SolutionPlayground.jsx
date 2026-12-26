"use client";

import {
  addEdge, Background, Controls, Handle, MarkerType, Position, ReactFlow, ReactFlowProvider,
  useEdgesState, useNodesState, useReactFlow,
} from "@xyflow/react";
import { Cpu, Database, Eraser, Globe, HardDrive, Layers, ListOrdered, Server, Smartphone, Trash2, Undo2, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import "@xyflow/react/dist/style.css";

const components = {
  client: { label: "Client", Icon: Smartphone },
  api: { label: "API", Icon: Server },
  worker: { label: "Worker", Icon: Cpu },
  queue: { label: "Queue", Icon: Layers },
  database: { label: "Database", Icon: Database },
  storage: { label: "Object storage", Icon: HardDrive },
  cdn: { label: "CDN", Icon: Globe },
  index: { label: "Index", Icon: ListOrdered },
  cache: { label: "Cache", Icon: Zap },
};

const componentFormat = "application/x-onesmallrefactor-component";
// Keep the storage keys so diagrams saved before the rename still load.
const storageKey = "foxglove:system-design:playground";
const previousStorageKey = "foxglove:system-design:photo-sharing-feed";
const historyLimit = 50;
const nodeOptions = { type: "component", zIndex: 1 };
const fitOptions = { maxZoom: 1, padding: 0.2 };
const edgeOptions = {
  type: "smoothstep",
  markerEnd: { type: MarkerType.ArrowClosed, width: 18, height: 18 },
};

function labelFor({ kind, label }) {
  return label.trim() || components[kind].label;
}

function ComponentNode({ data }) {
  const { Icon } = components[data.kind];
  return (
    <div className="playground-node">
      <Handle type="target" position={Position.Left} />
      <Icon size={17} aria-hidden="true" />
      <span>{labelFor(data)}</span>
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

const nodeTypes = { component: ComponentNode };

function parseDiagram(raw) {
  let saved;
  try {
    saved = JSON.parse(raw);
  } catch {
    return { nodes: [], edges: [] };
  }
  if (!Array.isArray(saved?.nodes) || !Array.isArray(saved.edges)) return { nodes: [], edges: [] };

  const nodes = saved.nodes.filter((node) =>
    typeof node?.id === "string" && Object.hasOwn(components, node.data?.kind)
    && typeof node.data.label === "string" && Number.isFinite(node.position?.x) && Number.isFinite(node.position.y),
  ).map(({ id, data, position }) => ({ ...nodeOptions, id, data, position }));
  const nodeIds = new Set(nodes.map(({ id }) => id));
  const edges = saved.edges.filter((edge) =>
    typeof edge?.id === "string" && nodeIds.has(edge.source) && nodeIds.has(edge.target),
  ).map(({ id, source, target }) => ({ id, source, target }));
  return { nodes, edges };
}

function isValidConnection({ source, target }) {
  return Boolean(source && target && source !== target);
}

function DiagramEditor() {
  const [nodes, setNodes, changeNodes] = useNodesState([]);
  const [edges, setEdges, changeEdges] = useEdgesState([]);
  const [history, setHistory] = useState([]);
  const [ready, setReady] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const canvas = useRef(null);
  const currentSnapshot = useRef(null);
  const flow = useReactFlow();
  const dragging = nodes.some((node) => node.dragging);

  useEffect(() => {
    try {
      const saved = parseDiagram(localStorage.getItem(storageKey) ?? localStorage.getItem(previousStorageKey));
      setNodes(saved.nodes);
      setEdges(saved.edges);
    } catch {
      setStorageAvailable(false);
    }
    setReady(true);
  }, [setNodes, setEdges]);

  useEffect(() => {
    if (!ready || dragging) return;
    const snapshot = JSON.stringify({
      nodes: nodes.map(({ id, data, position }) => ({ id, data, position })),
      edges: edges.map(({ id, source, target }) => ({ id, source, target })),
    });
    const previous = currentSnapshot.current;
    if (previous !== null && previous !== snapshot) {
      setHistory((past) => [...past.slice(1 - historyLimit), previous]);
    }
    currentSnapshot.current = snapshot;

    if (!storageAvailable) return;
    try {
      localStorage.setItem(storageKey, snapshot);
    } catch {
      setStorageAvailable(false);
    }
  }, [ready, dragging, storageAvailable, nodes, edges]);

  const names = new Map(nodes.map(({ id, data }) => [id, labelFor(data)]));
  const selectedNode = nodes.find((node) => node.selected);
  const hasSelection = Boolean(selectedNode || edges.some((edge) => edge.selected));
  const fromId = names.has(from) ? from : "";
  const toId = names.has(to) ? to : "";

  function addComponent(kind, point) {
    if (!Object.hasOwn(components, kind) || !canvas.current) return;
    const { left, top, width } = canvas.current.getBoundingClientRect();
    const origin = flow.screenToFlowPosition(point ?? { x: left + 24, y: top + 24 });
    const columns = Math.max(1, Math.floor((width / flow.getZoom() - 24) / 176));
    const id = crypto.randomUUID();
    setNodes((current) => {
      let position = origin;
      if (!point) {
        let slot = 0;
        while (current.some((node) => Math.abs(node.position.x - position.x) < 160 && Math.abs(node.position.y - position.y) < 64)) {
          slot++;
          position = { x: origin.x + (slot % columns) * 176, y: origin.y + Math.floor(slot / columns) * 76 };
        }
      }
      const baseLabel = components[kind].label;
      const existingLabels = new Set(current.map((node) => labelFor(node.data)));
      let label = baseLabel;
      for (let number = 2; existingLabels.has(label); number++) label = `${baseLabel} ${number}`;
      return [...current, { ...nodeOptions, id, position, data: { kind, label } }];
    });
  }

  function connect(connection) {
    if (isValidConnection(connection)) setEdges((current) => addEdge(connection, current));
  }

  function undo() {
    const previous = history.at(-1);
    if (!previous || dragging) return;
    const diagram = parseDiagram(previous);
    currentSnapshot.current = previous;
    setHistory((past) => past.slice(0, -1));
    setNodes(diagram.nodes);
    setEdges(diagram.edges);
  }

  function removeSelected() {
    const removed = new Set(nodes.filter((node) => node.selected).map((node) => node.id));
    setNodes((current) => current.filter((node) => !removed.has(node.id)));
    setEdges((current) => current.filter((edge) =>
      !edge.selected && !removed.has(edge.source) && !removed.has(edge.target),
    ));
  }

  function clearCanvas() {
    if (!window.confirm("Clear all components and connections from this diagram?")) return;
    setNodes([]);
    setEdges([]);
  }

  function renameSelected(event) {
    const label = event.target.value;
    setNodes((current) => current.map((node) =>
      node.id === selectedNode.id ? { ...node, data: { ...node.data, label } } : node,
    ));
  }

  if (!ready) return <p role="status">Loading playground…</p>;

  return (
    <div className="playground-layout">
      <aside className="panel playground-palette" aria-labelledby="playground-components">
        <h2 id="playground-components">Components</h2>
        <p>Drag a component onto the canvas or select it to add.</p>
        <ul>
          {Object.entries(components).map(([kind, { label, Icon }]) => (
            <li key={kind}>
              <button
                className="secondary-button playground-component"
                type="button"
                draggable
                onDragStart={(event) => {
                  event.dataTransfer.setData(componentFormat, kind);
                  event.dataTransfer.effectAllowed = "copy";
                }}
                onClick={() => addComponent(kind)}
              >
                <Icon size={17} aria-hidden="true" /> {label}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <section className="panel playground-board" aria-labelledby="playground-canvas">
        <div className="panel-toolbar">
          <h2 id="playground-canvas">Canvas</h2>
          <div className="playground-actions">
            <button className="quiet-button" type="button" disabled={!history.length || dragging} onClick={undo}>
              <Undo2 size={16} aria-hidden="true" /> Undo
            </button>
            <button className="quiet-button" type="button" disabled={!hasSelection} onClick={removeSelected}>
              <Trash2 size={16} aria-hidden="true" /> Remove selected
            </button>
            <button className="quiet-button" type="button" disabled={!nodes.length} onClick={clearCanvas}>
              <Eraser size={16} aria-hidden="true" /> Clear canvas
            </button>
          </div>
        </div>
        <div
          className="playground-canvas"
          ref={canvas}
          onDragOver={(event) => {
            if (!event.dataTransfer.types.includes(componentFormat)) return;
            event.preventDefault();
            event.dataTransfer.dropEffect = "copy";
          }}
          onDrop={(event) => {
            const kind = event.dataTransfer.getData(componentFormat);
            if (!kind) return;
            event.preventDefault();
            addComponent(kind, { x: event.clientX, y: event.clientY });
          }}
        >
          <ReactFlow
            nodes={nodes}
            edges={edges.map((edge) => ({
              ...edge,
              ariaLabel: `Connection from ${names.get(edge.source)} to ${names.get(edge.target)}`,
            }))}
            onNodesChange={changeNodes}
            onEdgesChange={changeEdges}
            onConnect={connect}
            isValidConnection={isValidConnection}
            nodeTypes={nodeTypes}
            defaultEdgeOptions={edgeOptions}
            defaultMarkerColor="var(--accent-text)"
            elevateEdgesOnSelect={false}
            fitView
            fitViewOptions={fitOptions}
            zoomOnScroll={false}
            preventScrolling={false}
            connectionRadius={24}
          >
            <Background gap={18} size={1.3} color="var(--playground-dot-color)" />
            <Controls showInteractive={false} fitViewOptions={fitOptions} />
          </ReactFlow>
          {!nodes.length ? <p className="playground-empty">Start by adding a client, an API, or a database.</p> : null}
        </div>
        <div className="playground-edit-tools">
          <p>Drag from the right handle of one component to the left handle of another, or use From and To.</p>
          <div className="playground-fields">
            <label>
              From
              <select value={fromId} onChange={(event) => setFrom(event.target.value)}>
                <option value="">Select component</option>
                {[...names].map(([id, name]) => <option value={id} key={id}>{name}</option>)}
              </select>
            </label>
            <label>
              To
              <select value={toId} onChange={(event) => setTo(event.target.value)}>
                <option value="">Select component</option>
                {[...names].map(([id, name]) => <option value={id} key={id}>{name}</option>)}
              </select>
            </label>
            <button className="secondary-button" type="button" disabled={!isValidConnection({ source: fromId, target: toId })}
              onClick={() => connect({ source: fromId, target: toId })}>
              Connect
            </button>
            {selectedNode ? (
              <label className="playground-name">
                Component name
                <input value={selectedNode.data.label} onChange={renameSelected} maxLength={48} />
              </label>
            ) : null}
          </div>
          {!storageAvailable ? <p role="status">Browser storage is unavailable. This diagram may be lost when you leave.</p> : null}
        </div>
      </section>
    </div>
  );
}

export default function SolutionPlayground() {
  return <ReactFlowProvider><DiagramEditor /></ReactFlowProvider>;
}

import { useCallback, useEffect, useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  useNodesState,
  useEdgesState,
  ReactFlowProvider,
  useReactFlow,
  MarkerType,
} from '@xyflow/react';
import { Network, RotateCcw } from 'lucide-react';

const LEVEL_STYLES = {
  0: {
    background: '#1E3A8A',
    color: '#FFFFFF',
    border: '2px solid #0F172A',
    borderRadius: '14px',
    fontWeight: 800,
    fontSize: '13px',
    padding: '10px 16px',
    boxShadow: '3px 3px 0px #0F172A',
    minWidth: 190,
    textAlign: 'center',
  },
  1: {
    background: '#ECFDF5',
    color: '#065F46',
    border: '2px solid #10B981',
    borderRadius: '12px',
    fontWeight: 700,
    fontSize: '12px',
    padding: '8px 14px',
    boxShadow: '2px 2px 0px #A7F3D0',
    minWidth: 165,
    textAlign: 'center',
  },
  2: {
    background: '#FFFFFF',
    color: '#1E293B',
    border: '1.5px solid #CBD5E1',
    borderRadius: '10px',
    fontWeight: 600,
    fontSize: '11.5px',
    padding: '7px 12px',
    minWidth: 150,
    textAlign: 'center',
  },
};

function buildFlowElements(mindMap) {
  if (!mindMap || !Array.isArray(mindMap.nodes)) {
    return { initialNodes: [], initialEdges: [] };
  }

  const initialNodes = mindMap.nodes.map((n) => ({
    id: n.id,
    position: { x: n.x ?? 0, y: n.y ?? 0 },
    data: { label: n.label },
    style: n.style || LEVEL_STYLES[n.level ?? 2] || LEVEL_STYLES[2],
    draggable: true,
  }));

  const initialEdges = (mindMap.edges || []).map((e) => ({
    id: e.id || `${e.source}-${e.target}`,
    source: e.source,
    target: e.target,
    type: 'smoothstep',
    animated: Boolean(e.animated),
    style: { stroke: '#64748B', strokeWidth: 1.8 },
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color: '#64748B',
      width: 16,
      height: 16,
    },
  }));

  return { initialNodes, initialEdges };
}

function MindMapCanvas({ mindMap }) {
  const { initialNodes, initialEdges } = useMemo(
    () => buildFlowElements(mindMap),
    [mindMap]
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const { fitView } = useReactFlow();

  useEffect(() => {
    setNodes(initialNodes);
    setEdges(initialEdges);
    const timer = setTimeout(() => {
      fitView({ padding: 0.18, duration: 250 });
    }, 60);
    return () => clearTimeout(timer);
  }, [initialNodes, initialEdges, setNodes, setEdges, fitView]);

  const handleReset = useCallback(() => {
    setNodes(initialNodes);
    setEdges(initialEdges);
    setTimeout(() => {
      fitView({ padding: 0.18, duration: 300 });
    }, 40);
  }, [initialNodes, initialEdges, setNodes, setEdges, fitView]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-[#1E3A8A] inline-block" /> Chủ đề trung tâm
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-emerald-200 border border-emerald-500 inline-block" /> Nhánh chính
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-white border border-slate-400 inline-block" /> Nhánh lá
          </span>
          <span className="hidden sm:inline text-slate-400">· Kéo thả node tự do & cuộn để zoom</span>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset vị trí / Fit View</span>
        </button>
      </div>

      <div className="h-[380px] sm:h-[420px] w-full rounded-2xl border-2 border-slate-200 bg-slate-50 overflow-hidden">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          fitView
          fitViewOptions={{ padding: 0.18 }}
          minZoom={0.4}
          maxZoom={1.8}
          proOptions={{ hideAttribution: true }}
        >
          <Background color="#CBD5E1" gap={18} size={1} />
          <Controls showInteractive={false} />
        </ReactFlow>
      </div>
    </div>
  );
}

export default function MindMapViewer({ mindMap, title = 'Sơ đồ tư duy tổng kết' }) {
  if (!mindMap || !Array.isArray(mindMap.nodes) || mindMap.nodes.length === 0) {
    return null;
  }

  return (
    <section className="card-hub p-5 sm:p-6 space-y-4">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center">
          <Network className="w-4 h-4" />
        </div>
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">{title}</h2>
          <p className="text-xs text-slate-500">Sơ đồ tư duy tương tác — kéo thả node để sắp xếp theo cách nhớ của bạn</p>
        </div>
      </div>

      <ReactFlowProvider>
        <MindMapCanvas mindMap={mindMap} />
      </ReactFlowProvider>
    </section>
  );
}

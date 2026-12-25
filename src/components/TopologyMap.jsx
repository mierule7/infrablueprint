import { ReactFlow, Background, MarkerType } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import CustomNode from './CustomNode'; 

const baseNodes = [
  { id: 'laptop', data: { label: 'Developer', icon: '💻' } },
  { id: 'github', data: { label: 'GitHub', icon: '🐙' } },
  { id: 'repo-server', data: { label: 'Repo Server', icon: '📦' } },
  { id: 'app-controller', data: { label: 'App Controller', icon: '🧠' } },
  { id: 'k8s-api', data: { label: 'K8s API', icon: '☸️' } },
  { id: 'worker', data: { label: 'Worker Node', icon: '⚙️' } },
  { id: 'eso', data: { label: 'ESO', icon: '🔐' } },
  { id: 'vault', data: { label: 'Vault', icon: '🏦' } },
  { id: 'pod', data: { label: 'Pod', icon: '📦' } },
  
  // Module 4 nodes: Spread out further to the right to prevent overlap
  { id: 'rollout-controller', data: { label: 'Rollout Controller', icon: '🚀' } },
  { id: 'ingress', data: { label: 'Ingress (Traffic)', icon: '🌐' } },
  { id: 'prometheus', data: { label: 'Prometheus', icon: '📊' } },
  // Module 6 (Terraform) nodes
  { id: 'ci-runner', data: { label: 'CI Runner', icon: '⚙️' } },
  { id: 'terraform', data: { label: 'Terraform', icon: '🟣' } },
  { id: 'aws', data: { label: 'AWS Cloud', icon: '☁️' } },
  { id: 'terraform-state', data: { label: 'State File', icon: '📄' } },
];

const baseEdges = [
  { id: 'laptop-github', source: 'laptop', target: 'github', markerEnd: { type: MarkerType.ArrowClosed }, type: 'smoothstep' },
  { id: 'github-repo', source: 'github', target: 'repo-server', markerEnd: { type: MarkerType.ArrowClosed }, type: 'smoothstep' },
  { id: 'repo-controller', source: 'repo-server', target: 'app-controller', markerEnd: { type: MarkerType.ArrowClosed }, type: 'smoothstep' },
  { id: 'controller-k8s', source: 'app-controller', target: 'k8s-api', markerEnd: { type: MarkerType.ArrowClosed }, type: 'smoothstep' },
  { id: 'k8s-worker', source: 'k8s-api', target: 'worker', markerEnd: { type: MarkerType.ArrowClosed }, type: 'smoothstep' },
  { id: 'k8s-eso', source: 'k8s-api', target: 'eso', markerEnd: { type: MarkerType.ArrowClosed }, type: 'smoothstep' },
  { id: 'eso-vault', source: 'eso', target: 'vault', markerEnd: { type: MarkerType.ArrowClosed }, type: 'smoothstep' },
  { id: 'eso-pod', source: 'eso', target: 'pod', markerEnd: { type: MarkerType.ArrowClosed }, type: 'smoothstep' },
  
  // Module 4 Edges
  { id: 'k8s-rollout', source: 'k8s-api', target: 'rollout-controller', markerEnd: { type: MarkerType.ArrowClosed }, type: 'smoothstep' },
  { id: 'rollout-ingress', source: 'rollout-controller', target: 'ingress', markerEnd: { type: MarkerType.ArrowClosed }, type: 'smoothstep' },
  { id: 'ingress-prometheus', source: 'ingress', target: 'prometheus', markerEnd: { type: MarkerType.ArrowClosed }, type: 'smoothstep' },
  { id: 'prometheus-rollout', source: 'prometheus', target: 'rollout-controller', markerEnd: { type: MarkerType.ArrowClosed }, type: 'smoothstep' },
  // Terraform Edges
  { id: 'laptop-terraform', source: 'laptop', target: 'terraform', markerEnd: { type: MarkerType.ArrowClosed }, type: 'smoothstep' },
  { id: 'laptop-aws', source: 'laptop', target: 'aws', markerEnd: { type: MarkerType.ArrowClosed }, type: 'smoothstep' },
  { id: 'github-ci', source: 'github', target: 'ci-runner', markerEnd: { type: MarkerType.ArrowClosed }, type: 'smoothstep' },
  { id: 'ci-terraform', source: 'ci-runner', target: 'terraform', markerEnd: { type: MarkerType.ArrowClosed }, type: 'smoothstep' },
  { id: 'terraform-aws', source: 'terraform', target: 'aws', markerEnd: { type: MarkerType.ArrowClosed }, type: 'smoothstep' },
  { id: 'terraform-state', source: 'terraform', target: 'terraform-state', markerEnd: { type: MarkerType.ArrowClosed }, type: 'smoothstep' },
];

const nodeTypes = { custom: CustomNode };

// Pick the sides of two boxes that face each other, so lines take the short way.
function sides([sx, sy], [tx, ty]) {
  const across = tx > sx ? ['r', 'l'] : ['l', 'r'];
  const down = ty > sy ? ['b', 't'] : ['t', 'b'];
  if (sy === ty) return across;
  if (sx === tx) return down;
  return [across[0], down[1]];
}

export default function TopologyMap({ step, layout, onPick }) {
  const styledNodes = baseNodes.filter(n => layout[n.id]).map(n => ({
    ...n,
    type: 'custom',
    position: { x: layout[n.id][0] * 260, y: layout[n.id][1] * 130 },
    data: { ...n.data, isActive: step?.activeNodes?.includes(n.id) },
  }));

  const styledEdges = baseEdges.filter(e => layout[e.source] && layout[e.target]).map(e => {
    const [from, to] = sides(layout[e.source], layout[e.target]);
    const on = e.id === step?.activeEdge;
    const color = on ? '#10b981' : '#4b5563';
    return {
      ...e,
      sourceHandle: 's-' + from,
      targetHandle: 't-' + to,
      animated: on,
      zIndex: on ? 1 : 0,
      markerEnd: { type: MarkerType.ArrowClosed, color },
      style: { stroke: color, strokeWidth: on ? 3 : 2 },
    };
  });

  return (
    <ReactFlow 
      nodes={styledNodes} 
      edges={styledEdges} 
      nodeTypes={nodeTypes} 
      fitView
      onNodeClick={(_, node) => onPick(node.id)}
      proOptions={{ hideAttribution: true }}
    >
      <Background color="#1f2937" gap={20} />
    </ReactFlow>
  );
}
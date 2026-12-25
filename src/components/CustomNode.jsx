import { Handle, Position } from '@xyflow/react';

const SIDES = { l: Position.Left, r: Position.Right, t: Position.Top, b: Position.Bottom };

export default function CustomNode({ data }) {
  const isActive = data.isActive;

  return (
    <div className={`
      relative flex items-center gap-3 px-5 py-3 rounded-xl border-2 transition-all duration-300 shadow-lg
      ${isActive 
        ? 'bg-blue-900/40 border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.6)] scale-105' 
        : 'bg-gray-800/90 border-gray-600 hover:border-gray-400'}
    `}>
      {/* Icon */}
      <div className={`text-2xl transition-transform duration-300 ${isActive ? 'scale-125' : ''}`}>
        {data.icon}
      </div>
      
      {/* Label */}
      <div className={`font-mono text-sm font-bold tracking-wide transition-colors ${isActive ? 'text-blue-100' : 'text-gray-300'}`}>
        {data.label}
      </div>

      {Object.entries(SIDES).flatMap(([key, side]) => ['source', 'target'].map((type) => (
        <Handle key={type[0] + key} id={`${type[0]}-${key}`} type={type} position={side} className="opacity-0!" />
      )))}
    </div>
  );
}
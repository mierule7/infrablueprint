import { BaseEdge, getSmoothStepPath } from '@xyflow/react';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

gsap.registerPlugin(MotionPathPlugin);

export default function TravelingEdge({ 
  id, sourceX, sourceY, targetX, targetY, 
  sourcePosition, targetPosition, style, markerEnd, 
  isActive, packetLabel 
}) {
  const packetRef = useRef(null);
  const labelRef = useRef(null);
  const pathRef = useRef(null);

  // Calculate the smooth path between nodes
  const [edgePath] = getSmoothStepPath({
    sourceX, sourceY, sourcePosition,
    targetX, targetY, targetPosition,
  });

  useEffect(() => {
    if (isActive && packetRef.current && pathRef.current) {
      // Kill any previous animation to prevent conflicts
      gsap.killTweensOf(packetRef.current);
      
      // Reset packet to visible and normal size
      gsap.set(packetRef.current, { opacity: 1, scale: 1 });
      
      // Update the text label
      if (labelRef.current) {
        labelRef.current.textContent = packetLabel || "DATA";
      }

      // Animate the packet group along the SVG path
      gsap.to(packetRef.current, {
        duration: 1.5,
        motionPath: {
          path: pathRef.current,
          align: pathRef.current,
          alignOrigin: [0.5, 0.5],
          autoRotate: false, // Keep the text upright
        },
        ease: "power1.inOut", // Smooth acceleration and deceleration
        onComplete: () => {
          // Fade out smoothly after reaching the destination
          gsap.to(packetRef.current, { opacity: 0, duration: 0.3 });
        }
      });
    }
  }, [isActive, packetLabel]);

  return (
    <>
      {/* The Wire */}
      <BaseEdge 
        ref={pathRef}
        path={edgePath} 
        markerEnd={markerEnd} 
        style={{
          ...style,
          strokeDasharray: isActive ? '5, 5' : 'none',
        }} 
      />
      
      {/* The Traveling Packet (Only renders when active) */}
      {isActive && (
        <g ref={packetRef} style={{ opacity: 0 }}>
          {/* Glowing Dot */}
          <circle r="6" fill="#10b981" filter="drop-shadow(0 0 6px #10b981)" />
          {/* Text Label */}
          <text 
            ref={labelRef}
            x="12" 
            y="-10" 
            fill="#10b981" 
            fontSize="12" 
            fontWeight="bold"
            style={{ textShadow: '0px 0px 4px rgba(0,0,0,0.9)' }}
          >
            DATA
          </text>
        </g>
      )}
    </>
  );
}
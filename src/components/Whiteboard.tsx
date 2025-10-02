"use client";

import { useState, useRef } from "react";
import { Stage, Layer, Line } from "react-konva";
import type { KonvaEventObject } from "konva/lib/Node";

interface DrawnLine {
  points: number[];
}

type MouseOrTouchEvent = KonvaEventObject<MouseEvent | TouchEvent>;

const Whiteboard = () => {
  const [lines, setLines] = useState<DrawnLine[]>([]);
  const isDrawing = useRef(false);

  const handleMouseDown = (e: MouseOrTouchEvent) => {
    isDrawing.current = true;
    const pos = e.target.getStage()?.getPointerPosition();
    if (!pos) return;
    setLines([...lines, { points: [pos.x, pos.y] }]);
  };

  const handleMouseMove = (e: MouseOrTouchEvent) => {
    if (!isDrawing.current) {
      return;
    }
    const stage = e.target.getStage();
    const point = stage?.getPointerPosition();
    if (!point) return;

    const lastLine = lines[lines.length - 1];
    const newLine = {
      ...lastLine,
      points: [...lastLine.points, point.x, point.y],
    };

    const newLines = [...lines];
    newLines[lines.length - 1] = newLine;
    setLines(newLines);
  };

  const handleMouseUp = () => {
    isDrawing.current = false;
  };

  const handleClear = () => {
    setLines([]);
  };

  return (
    <div className="touch-none rounded-lg border-2 border-slate-200 bg-white">
      <Stage
        width={350}
        height={200}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchStart={handleMouseDown}
        onTouchMove={handleMouseMove}
        onTouchEnd={handleMouseUp}
      >
        <Layer>
          {lines.map((line, i) => (
            <Line
              key={i}
              points={line.points}
              stroke="#334155"
              strokeWidth={4}
              tension={0.5}
              lineCap="round"
              lineJoin="round"
            />
          ))}
        </Layer>
      </Stage>
      <div className="border-t-2 border-slate-200 p-2 text-right">
        <button
          onClick={handleClear}
          className="rounded bg-slate-200 px-3 py-1 text-sm font-semibold text-slate-600 hover:bg-slate-300"
        >
          Clear
        </button>
      </div>
    </div>
  );
};

export default Whiteboard;

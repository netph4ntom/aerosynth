import { useRef, useState } from 'react';
import {
  computeCropLayout,
  type CropOffset,
  type ImageDimensions,
} from '@/lib/cropMath';

export function useImageCropper(frame: ImageDimensions) {
  const [naturalSize, setNaturalSize] = useState<ImageDimensions | null>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState<CropOffset>({ x: 0, y: 0 });
  const dragStartRef = useRef<{
    pointerX: number;
    pointerY: number;
    originX: number;
    originY: number;
  } | null>(null);

  const layout = naturalSize
    ? computeCropLayout(naturalSize, zoom, offset, frame)
    : null;

  const handleImageLoad = (width: number, height: number) => {
    setNaturalSize({ width, height });
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!layout) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStartRef.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      originX: offset.x,
      originY: offset.y,
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStartRef.current;
    if (!drag || !layout) return;
    const nextX = drag.originX + (event.clientX - drag.pointerX);
    const nextY = drag.originY + (event.clientY - drag.pointerY);
    setOffset({
      x: Math.max(-layout.maxX, Math.min(layout.maxX, nextX)),
      y: Math.max(-layout.maxY, Math.min(layout.maxY, nextY)),
    });
  };

  const handlePointerEnd = () => {
    dragStartRef.current = null;
  };

  const handleZoomChange = (nextZoom: number) => {
    setZoom(nextZoom);
    if (!naturalSize) return;
    const nextLayout = computeCropLayout(naturalSize, nextZoom, offset, frame);
    setOffset((prev) => ({
      x: Math.max(-nextLayout.maxX, Math.min(nextLayout.maxX, prev.x)),
      y: Math.max(-nextLayout.maxY, Math.min(nextLayout.maxY, prev.y)),
    }));
  };

  const handleReset = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  return {
    zoom,
    layout,
    handleImageLoad,
    handlePointerDown,
    handlePointerMove,
    handlePointerEnd,
    handleZoomChange,
    handleReset,
  };
}

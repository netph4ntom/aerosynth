import type { CropRect } from './storage';

export interface ImageDimensions {
  width: number;
  height: number;
}

export interface CropPreset {
  label: string;
  frame: ImageDimensions;
  target: ImageDimensions;
}

export const MEMBER_CROP_PRESET: CropPreset = {
  label: '4:5',
  frame: { width: 240, height: 300 },
  target: { width: 800, height: 1000 },
};

export const GALLERY_CROP_PRESET: CropPreset = {
  label: '4:3',
  frame: { width: 260, height: 195 },
  target: { width: 1200, height: 900 },
};

export interface CropOffset {
  x: number;
  y: number;
}

export interface CropLayout {
  scale: number;
  renderedW: number;
  renderedH: number;
  left: number;
  top: number;
  maxX: number;
  maxY: number;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function computeCropLayout(
  natural: ImageDimensions,
  zoom: number,
  offset: CropOffset,
  frame: ImageDimensions,
): CropLayout {
  const baseScale = Math.max(
    frame.width / natural.width,
    frame.height / natural.height,
  );
  const scale = baseScale * zoom;
  const renderedW = natural.width * scale;
  const renderedH = natural.height * scale;
  const maxX = Math.max(0, (renderedW - frame.width) / 2);
  const maxY = Math.max(0, (renderedH - frame.height) / 2);
  const clampedX = clamp(offset.x, -maxX, maxX);
  const clampedY = clamp(offset.y, -maxY, maxY);

  return {
    scale,
    renderedW,
    renderedH,
    left: (frame.width - renderedW) / 2 + clampedX,
    top: (frame.height - renderedH) / 2 + clampedY,
    maxX,
    maxY,
  };
}

export function computeSourceRect(
  layout: CropLayout,
  frame: ImageDimensions,
): CropRect {
  return {
    sx: -layout.left / layout.scale,
    sy: -layout.top / layout.scale,
    sWidth: frame.width / layout.scale,
    sHeight: frame.height / layout.scale,
  };
}

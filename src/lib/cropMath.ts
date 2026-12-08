import type { CropRect } from './storage';

export const CROP_FRAME_WIDTH = 240;
export const CROP_FRAME_HEIGHT = 300;
export const MEMBER_CROP_TARGET_WIDTH = 800;
export const MEMBER_CROP_TARGET_HEIGHT = 1000;

export interface ImageDimensions {
  width: number;
  height: number;
}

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
): CropLayout {
  const baseScale = Math.max(
    CROP_FRAME_WIDTH / natural.width,
    CROP_FRAME_HEIGHT / natural.height,
  );
  const scale = baseScale * zoom;
  const renderedW = natural.width * scale;
  const renderedH = natural.height * scale;
  const maxX = Math.max(0, (renderedW - CROP_FRAME_WIDTH) / 2);
  const maxY = Math.max(0, (renderedH - CROP_FRAME_HEIGHT) / 2);
  const clampedX = clamp(offset.x, -maxX, maxX);
  const clampedY = clamp(offset.y, -maxY, maxY);

  return {
    scale,
    renderedW,
    renderedH,
    left: (CROP_FRAME_WIDTH - renderedW) / 2 + clampedX,
    top: (CROP_FRAME_HEIGHT - renderedH) / 2 + clampedY,
    maxX,
    maxY,
  };
}

export function computeSourceRect(layout: CropLayout): CropRect {
  return {
    sx: -layout.left / layout.scale,
    sy: -layout.top / layout.scale,
    sWidth: CROP_FRAME_WIDTH / layout.scale,
    sHeight: CROP_FRAME_HEIGHT / layout.scale,
  };
}


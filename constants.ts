import type { AspectRatio, LightingStyle, CameraPerspective } from './types';

export const ASPECT_RATIOS: AspectRatio[] = ["1:1", "4:3", "3:4", "16:9", "9:16"];
// FIX: Changed French string values to English to match the LightingStyle type definition.
export const LIGHTING_STYLES: LightingStyle[] = ["Studio Light", "Natural Light", "Dramatic", "Cinematic", "Soft Light"];
// FIX: Changed French string values to English to match the CameraPerspective type definition.
export const CAMERA_PERSPECTIVES: CameraPerspective[] = ["Front View", "Eye-Level", "Top-Down", "Low-Angle", "45-Degree Angle"];
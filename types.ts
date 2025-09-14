
export type AspectRatio = "1:1" | "4:3" | "3:4" | "16:9" | "9:16";
export type LightingStyle = "Studio Light" | "Natural Light" | "Dramatic" | "Cinematic" | "Soft Light";
export type CameraPerspective = "Front View" | "Eye-Level" | "Top-Down" | "Low-Angle" | "45-Degree Angle";

export interface ImageFile {
  base64: string;
  mimeType: string;
}

export type RequiredRegion = {
  id: string;
  start: number;   // seconds
  end: number;     // seconds
  label?: string;  // optional
};

export type Episode = {
  version: number; 
  id: string;
  title: string;
  mediaFile: string;                   // just the file name, e.g. "sample.mp4"
  requiredRegions: RequiredRegion[];   // [] = a list of them
};

export type Interaction = {
  id: string;
  time: number;
  type: string;
  config: Record<string, unknown>;
  required: boolean;
  scored: boolean;
};

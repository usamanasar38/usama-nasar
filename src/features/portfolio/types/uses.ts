export type UsesStatus = "main" | "backup" | "trying";

export interface UsesItem {
  key: string;
  title: string;
  /** One or two short sentences after the name, in first person: what it is, why I use it. */
  description: string;
  /** Shown as a small pill next to the title. */
  status?: UsesStatus;
  /** Official site; omitted for hardware. */
  href?: string;
}

export interface UsesGroup {
  key: string;
  title: string;
  items: UsesItem[];
}

export interface UsesPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
}

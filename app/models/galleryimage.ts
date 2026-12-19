export interface GalleryImage {
  src: string;
  alt: string;
  /** Shown on hover and in the viewer. Falls back to alt. */
  caption?: string;
  /** Real pixel size, filled in on the server so space is reserved before load */
  width: number;
  height: number;
  /** Tiny blurred preview shown while the full image loads */
  blurDataURL?: string;
}

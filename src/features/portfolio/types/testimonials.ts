export type TestimonialPlatform = "linkedin";

export interface Testimonial {
  key: string;
  /** Where the testimonial was written; picks the card's platform icon */
  platform: TestimonialPlatform;
  /** `[BRACKETS]` hides the card until it's filled in */
  authorName: string;
  /** Headline or role; omitted when not known */
  authorTagline?: string;
  /** Path under public/; omitted shows initials */
  authorAvatar?: string;
  /** Opens in a new tab when the card is clicked */
  url: string;
  /** The full text, verbatim */
  quote: string;
  /** The part shown on the card: verbatim words from `quote`, cuts marked with "…". Falls back to `quote`. */
  excerpt?: string;
}

/**
 * Types for scraped Facebook data
 */

export interface ProfileData {
  /** Business page name */
  name: string;
  /** Page category (e.g., "Education", "Local Business") */
  category: string;
  /** Number of followers/likes */
  followers: number | null;
  /** Star rating (1-5) */
  rating: number | null;
  /** Number of reviews */
  reviewCount: number | null;
  /** About/description text */
  about: string | null;
  /** Business hours if available */
  hours: string | null;
  /** Location/address if available */
  location: string | null;
  /** Profile image URL */
  profileImageUrl: string | null;
  /** Cover photo URL */
  coverPhotoUrl: string | null;
}

export interface EventData {
  /** Event title */
  title: string;
  /** Event date/time */
  datetime: string | null;
  /** Event location */
  location: string | null;
  /** Event description */
  description: string | null;
  /** Number of people interested */
  interested: number | null;
  /** Number of people going */
  going: number | null;
  /** Event URL */
  url: string | null;
  /** Event image URL */
  imageUrl: string | null;
}

export interface PostEngagement {
  /** Number of likes/reactions */
  likes: number;
  /** Number of comments */
  comments: number;
  /** Number of shares */
  shares: number;
}

export interface PostData {
  /** Post text content */
  content: string;
  /** Post timestamp */
  timestamp: string | null;
  /** Post type (photo, video, link, status) */
  type: 'photo' | 'video' | 'link' | 'status' | 'unknown';
  /** Whether this is a featured/pinned post */
  isFeatured: boolean;
  /** Engagement metrics if available */
  engagement: PostEngagement | null;
  /** Post URL */
  url: string | null;
  /** Media URLs (images, videos) */
  mediaUrls: string[];
  /** Link preview URL if it's a link post */
  linkUrl: string | null;
}

export interface ScrapedData {
  /** When the scrape was performed */
  timestamp: string;
  /** The Facebook page URL that was scraped */
  pageUrl: string;
  /** Profile/business information */
  profile: ProfileData;
  /** Upcoming events */
  events: EventData[];
  /** Featured/pinned posts */
  featuredPosts: PostData[];
  /** Recent posts */
  recentPosts: PostData[];
}

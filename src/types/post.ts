export interface Post {
  title: string          // The post's title
  description: string    // Short summary or excerpt
  date: string           // Post publication date (e.g., "October 18, 2025")
  author?: string        // Optional author name
  imageUrl: string       // URL of the post image
  tags: string[]         // List of tags or categories
  link: string           // URL to full post
}

export const dummyPost: Post = {
  title: "Saving the Rainforests",
  description:
    "Rainforests are disappearing at an alarming rate. Learn simple, impactful ways you can help protect these vital ecosystems through lifestyle changes, awareness, and action.",
  date: "October 18, 2025",
  author: "Olivia Green",
  imageUrl: "https://images.panda.org/assets/images/pages/welcome/orangutan_1600x1000_279157.jpg",
  tags: ["Environment", "Sustainability", "Wildlife"],
  link: "https://www.worldwildlife.org"
}
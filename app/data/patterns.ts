export interface Pattern {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export const patterns: Pattern[] = [
  {
    id: "1",
    title: "Presence Indicators",
    description: "Visual cues that show who is currently active or viewing a space, creating awareness of others' presence in real-time.",
    imageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop",
  },
  {
    id: "2",
    title: "Typing Indicators",
    description: "Animated dots or text that reveal when someone is composing a message, signaling active engagement and reducing perceived latency.",
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop",
  },
  {
    id: "3",
    title: "Read Receipts",
    description: "Status markers that confirm message delivery and reading, establishing mutual acknowledgment in asynchronous communication.",
    imageUrl: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=800&h=600&fit=crop",
  },
  {
    id: "4",
    title: "Live Cursors",
    description: "Shared cursors that move in real-time across collaborative interfaces, making remote collaboration feel more immediate and connected.",
    imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop",
  },
  {
    id: "5",
    title: "Activity Feeds",
    description: "Streams of updates showing recent actions and interactions, creating a sense of community and shared experience.",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
  },
  {
    id: "6",
    title: "Avatar Clusters",
    description: "Grouped profile pictures representing multiple participants, visually communicating the size and composition of a digital gathering.",
    imageUrl: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&h=600&fit=crop",
  },
  {
    id: "7",
    title: "Status Badges",
    description: "Small indicators showing availability, mood, or current activity, allowing users to express context without explicit communication.",
    imageUrl: "https://images.unsplash.com/photo-1556155092-490a1ba16284?w=800&h=600&fit=crop",
  },
  {
    id: "8",
    title: "Reaction Buttons",
    description: "Quick-response emoji or icon buttons that enable lightweight feedback, reducing friction in expressing sentiment.",
    imageUrl: "https://images.unsplash.com/photo-1611262588024-d12430b98920?w=800&h=600&fit=crop",
  },
  {
    id: "9",
    title: "Shared Annotations",
    description: "Collaborative markup and comments that appear in real-time, making collective review and discussion feel synchronous.",
    imageUrl: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=600&fit=crop",
  },
  {
    id: "10",
    title: "Notification Bubbles",
    description: "Animated counters and badges that draw attention to new activity, creating anticipation and encouraging engagement.",
    imageUrl: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop",
  },
  {
    id: "11",
    title: "Voice Waveforms",
    description: "Visual representations of audio input that pulse with speech, making voice interactions feel more tangible and present.",
    imageUrl: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&h=600&fit=crop",
  },
  {
    id: "12",
    title: "Co-browsing Highlights",
    description: "Visual markers showing where others are looking or clicking, enabling shared attention and guided exploration.",
    imageUrl: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop",
  },
];

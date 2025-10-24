
export enum AppTab {
  Campaign = 'Campaign',
  Image = 'Image',
  Chat = 'Chat',
}

export interface CampaignOutput {
  subjects: string[];
  body: string;
  image: string; // base64 string
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export type AspectRatio = "16:9" | "9:16" | "1:1" | "4:3" | "3:4";

export type Language = 'en' | 'ar';

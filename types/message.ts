export interface Message {
  id: number;
  content: string;
  sender: "user" | "bot";
  role: "user" | "assistant";
  timestamp: Date;
}

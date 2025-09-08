
import { useEffect, useState } from "react";
import type { Message } from "@/hook/useChat";

export default function useHtmlPreview(messages: Message[]) {
  const [generatedCode, setGeneratedCode] = useState<string>("");
  const [showPreview, setShowPreview] = useState(false);

  // Extract HTML code from bot messages automatically
  useEffect(() => {
    if (messages.length > 0) {
      const lastBotMsg = [...messages].reverse().find((msg) => msg.sender === "bot");
      console.log(lastBotMsg)
      if (lastBotMsg) {
        const codeMatch = lastBotMsg.content.match(/```html([\s\S]*?)```/i);
        if (codeMatch) {
          setGeneratedCode(codeMatch[1].trim());
        } else if (lastBotMsg.content.includes("<") && lastBotMsg.content.includes(">")) {
          setGeneratedCode(lastBotMsg.content.trim());
        }
      }
    }
  }, [messages]);

 
  // Open preview in a new tab
  const handleOpenInNewTab = () => {
  if (!generatedCode) return;
  const htmlBlob = new Blob([generatedCode], { type: "text/html" });
  const url = URL.createObjectURL(htmlBlob);
  window.open(url, "_blank");
  URL.revokeObjectURL(url); 
};


  return {
    generatedCode,
    showPreview,
    setShowPreview,
    handleOpenInNewTab,
  };
}

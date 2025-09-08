import { useEffect, useState } from "react";
import { Message } from "@/types";

export default function useHtmlPreview(messages: Message[]) {
  // create a seperate hook for the states
  const [generatedCode, setGeneratedCode] = useState<string>("");
  const [showPreview, setShowPreview] = useState(false);

  // This code can be simpler, remove the nested if statements
  useEffect(() => {
    if (messages.length > 0) {
      const lastBotMsg = [...messages]
        .reverse()
        .find((msg) => msg.sender === "bot");
      console.log(lastBotMsg);
      if (lastBotMsg) {
        const codeMatch = lastBotMsg.content.match(/```html([\s\S]*?)```/i);
        if (codeMatch) {
          setGeneratedCode(codeMatch[1].trim());
        } else if (
          lastBotMsg.content.includes("<") &&
          lastBotMsg.content.includes(">")
        ) {
          setGeneratedCode(lastBotMsg.content.trim());
        }
      }
    }
  }, [messages]);

  // This function belong in an helper file or a seperate file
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

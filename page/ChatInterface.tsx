"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import {
  Send,
  Bot,
  User,
  Sparkles,
  ExternalLink,
  Eye,
  EyeOff,
} from "lucide-react";
import { useChat } from "@/hook/useChat";
import useHtmlPreview from "@/hook/useHtml";

export default function ChatInterface() {
  const { messages, inputValue, setInputValue, isTyping, handleSendMessage } =
    useChat();
  const { generatedCode, showPreview, setShowPreview, handleOpenInNewTab } =
    useHtmlPreview(messages);

  return (
    <div className="flex h-screen bg-white  overflow-hidden">
      {showPreview && generatedCode && (
        <div className="w-1/2 bg-white flex flex-col">
          {/* Preview Header */}
          <div className="p-4 bg-white">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800">
                Live Preview
              </h2>
              <div className="flex items-center gap-2">
                <Button
                  onClick={handleOpenInNewTab}
                  size="sm"
                  variant="outline"
                  className="flex items-center gap-2 bg-transparent"
                >
                  <ExternalLink className="h-4 w-4" />
                  Open
                </Button>
              </div>
            </div>
          </div>

          {/* Preview Content */}
          <div className="flex-1 p-4">
            <div className="h-full rounded-lg overflow-hidden">
              <iframe
                srcDoc={generatedCode}
                sandbox="allow-same-origin allow-scripts"
                className="w-full h-full"
                title="Generated Design Preview"
              />
            </div>
          </div>
        </div>
      )}

      <div
        className={`flex flex-col overflow-hidden ${
          showPreview && generatedCode ? "w-1/2" : "w-full"
        } transition-all duration-300`}
      >
        {/* Header */}
        <div className="flex-shrink-0 p-6 bg-white flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl text-white">
              <Bot className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
                Paika Gen
              </h1>
              <p className="text-sm text-slate-500 font-medium">
                Your AI assistant
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {generatedCode && (
              <Button
                onClick={() => setShowPreview(!showPreview)}
                variant="outline"
                size="sm"
                className="flex items-center gap-2"
              >
                {showPreview ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
                {showPreview ? "Hide Preview" : "Show Preview"}
              </Button>
            )}

            <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded-full">
              <Sparkles className="h-4 w-4 text-emerald-500" />
              <span className="text-sm font-medium text-emerald-600">
                Online
              </span>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-6 bg-white hide-scrollbar scroll-smooth">
          {/* Empty state */}
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="p-8 bg-gradient-to-br from-purple-100 to-purple-50 rounded-3xl mb-6">
                <Bot className="h-16 w-16 text-purple-500 mx-auto" />
              </div>
              <h3 className="text-2xl font-bold text-slate-700 mb-3 tracking-tight">
                Welcome to Paika Gen
              </h3>
              <p className="max-w-md text-slate-500 text-lg leading-relaxed">
                Ask me anything and I&apos;ll do my best to assist you with
                intelligent responses!
              </p>
            </div>
          )}

          {/* Render messages */}
          <div className="space-y-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-4 ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                } animate-in slide-in-from-bottom-2 duration-300`}
              >
                {/* Bot Avatar */}
                {msg.sender === "bot" && (
                  <Avatar className="h-10 w-10 flex-shrink-0 bg-gradient-to-br from-purple-100 to-purple-50">
                    <Bot className="h-5 w-5 text-purple-600 m-2.5" />
                  </Avatar>
                )}

                {/* Message Bubble */}
                <div className="flex flex-col max-w-[80%] lg:max-w-[70%]">
                  <Card
                    className={`p-5 rounded-3xl text-base leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-br-lg"
                        : "bg-white text-slate-800 rounded-bl-lg"
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  </Card>
                  <span
                    className={`text-xs text-slate-400 mt-2 font-medium ${
                      msg.sender === "user" ? "text-right" : "text-left"
                    }`}
                  >
                    {new Date(msg.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>

                {/* User Avatar */}
                {msg.sender === "user" && (
                  <Avatar className="h-10 w-10 flex-shrink-0 bg-gradient-to-br from-slate-100 to-slate-50">
                    <User className="h-5 w-5 text-slate-600 m-2.5" />
                  </Avatar>
                )}
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex gap-4 justify-start items-center animate-in slide-in-from-bottom-2 duration-300">
                <Avatar className="h-10 w-10 flex-shrink-0 bg-gradient-to-br from-purple-100 to-purple-50">
                  <Bot className="h-5 w-5 text-purple-600 m-2.5" />
                </Avatar>
                <div className="bg-white text-slate-500 px-5 py-3 rounded-2xl animate-pulse">
                  <div className="flex items-center gap-1">
                    <span>Typing</span>
                    <div className="flex gap-1">
                      <div className="w-1 h-1 bg-slate-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-1 h-1 bg-slate-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-1 h-1 bg-slate-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Input */}
        <div className="flex-shrink-0 p-6 bg-white">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputValue);
              setInputValue("");
            }}
            className="flex gap-4 items-center max-w-4xl mx-auto"
          >
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message here..."
              className="flex-1 rounded-2xl py-4 px-6 focus:border-purple-300 focus:ring-purple-200 text-base bg-white"
              disabled={isTyping}
            />
            <Button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className="rounded-2xl p-4 bg-gradient-to-br from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white transition-all duration-200"
            >
              <Send className="h-5 w-5" />
            </Button>
          </form>
          <p className="text-xs text-center text-slate-400 mt-4 font-medium">
            Paika Gen can make mistakes. Please verify important information.
          </p>
        </div>
      </div>
    </div>
  );
}

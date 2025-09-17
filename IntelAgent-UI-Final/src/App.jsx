import { useState } from "react";

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: "user", content: input }]);
    setInput("");
    // qui puoi aggiungere la chiamata API a OpenAI
  };

  return (
    <div className="flex h-screen bg-white text-gray-900">
      {/* Sidebar */}
      <div className="w-64 border-r border-gray-200 p-4 flex flex-col">
        <button className="mb-4 flex items-center space-x-2 rounded-md bg-gray-100 px-3 py-2 text-sm font-medium hover:bg-gray-200">
          <span>＋</span> <span>New chat</span>
        </button>

        <div className="flex-1 overflow-y-auto">
          <div className="mb-2 flex items-center space-x-2 cursor-pointer hover:bg-gray-100 p-2 rounded-md">
            <span>📊</span> <span>Analisi Bitcoin</span>
          </div>
          <div className="mb-2 flex items-center space-x-2 cursor-pointer hover:bg-gray-100 p-2 rounded-md">
            <span>📑</span> <span>Report mercati</span>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4">
        {/* Hero section */}
        {messages.length === 0 ? (
          <div className="max-w-xl text-center">
            {/* Logo */}
            <img
              src="/intelnos-logo.png"
              alt="Intelnos Logo"
              className="mx-auto mb-6 h-14 w-auto"
            />

            <h1 className="text-2xl font-bold mb-6 text-[#64d36a]">
              Migliora le decisioni con Intel Agent
            </h1>

            {/* Input box con arcobaleno */}
            <div className="relative w-full">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Scrivimi... sono qui per te"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#5aa7ff]"
              />
              <button
                onClick={handleSend}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md bg-[#64d36a] px-3 py-1 text-white hover:bg-green-600"
              >
                ↑
              </button>
            </div>

            {/* Barra arcobaleno sotto l'input */}
            <div className="mt-1 h-1 w-full rounded-full bg-gradient-to-r from-pink-500 via-yellow-400 via-green-400 via-blue-500 to-purple-600 animate-pulse"></div>

            {/* Suggested prompts */}
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <button className="rounded-full border px-4 py-2 text-sm hover:bg-gray-100">
                Come usare Intel Agent?
              </button>
              <button className="rounded-full border px-4 py-2 text-sm hover:bg-gray-100">
                Aggiornamento ultimo report?
              </button>
              <button className="rounded-full border px-4 py-2 text-sm hover:bg-gray-100">
                Risultati del portafoglio?
              </button>
            </div>

            {/* Disclaimer */}
            <div className="mt-6 rounded-md border p-3 text-sm text-gray-600">
              <strong>Disclaimer:</strong> Il tuo consulente AI addestrato per
              aiutarti a prendere decisioni migliori.
            </div>
          </div>
        ) : (
          // Chat messages
          <div className="flex-1 w-full max-w-3xl flex flex-col">
            <div className="flex-1 overflow-y-auto space-y-4 p-4">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`rounded-lg px-4 py-2 ${
                      msg.role === "user"
                        ? "bg-[#5aa7ff] text-white"
                        : "bg-gray-200 text-gray-900"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>

            {/* Input at bottom when chat active */}
            <div className="border-t p-4 flex items-center space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Scrivi un messaggio..."
                className="flex-1 rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#64d36a]"
              />
              <button
                onClick={handleSend}
                className="rounded-md bg-[#64d36a] px-4 py-2 text-white hover:bg-green-600"
              >
                Invia
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

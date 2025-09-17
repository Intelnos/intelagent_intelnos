import { useState } from 'react';

/**
 * The main chat application component.  It displays a sidebar with a logo and
 * previous chats, a central pane that either shows a welcome screen or
 * conversation history, and an input bar for sending messages.  The UI is
 * inspired by ChatGPT's layout and uses TailwindCSS for styling.
 */
export default function App() {
  // Keep track of the chat messages in state.  Each message has a role
  // ('user' or 'assistant') and the content text.
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  /**
   * Sends the current input to the OpenAI assistant and appends both
   * the user's message and the assistant's reply to the conversation.
   */
  async function sendMessage() {
    const trimmed = input.trim();
    if (!trimmed) return;
    const userMessage = { role: 'user', content: trimmed };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    try {
      const response = await fetch('https://api.openai.com/v1/threads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          assistant_id: 'asst_qc5ywujh3oHabxwmhsyrGey2',
          messages: [{ role: 'user', content: trimmed }]
        })
      });
      const data = await response.json();
      const replyText = data.output_text || 'Non riesco a rispondere al momento.';
      const assistantMessage = { role: 'assistant', content: replyText };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage = { role: 'assistant', content: 'Si è verificato un errore durante la richiesta.' };
      setMessages(prev => [...prev, errorMessage]);
    }
  }

  /**
   * Handles pressing Enter in the input field.
   */
  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      event.preventDefault();
      sendMessage();
    }
  }

  /**
   * Renders a single chat bubble.  User messages appear on the right in
   * green and assistant messages on the left in a light gray box.
   */
  function ChatBubble({ role, content }) {
    const isUser = role === 'user';
    const bubbleClasses = isUser
      ? 'bg-[#64d36a] text-white'
      : 'bg-gray-100 text-gray-900';
    const alignment = isUser ? 'justify-end' : 'justify-start';
    return (
      <div className={`flex ${alignment}`}>
        <div className={`px-4 py-2 rounded-2xl max-w-xl ${bubbleClasses}`}>{content}</div>
      </div>
    );
  }

  // Quick action buttons displayed on the welcome screen.  Clicking a button
  // sends a predefined question to the assistant.
  const quickPrompts = [
    'Come usare Intel Agent?',
    'Aggiornamento ultimo report?',
    'Risultati del portafoglio?'
  ];

  /**
   * Sends one of the predefined quick prompts.  It is a convenience for
   * beginners to get started with the chat quickly.
   */
  function sendQuickPrompt(prompt) {
    setInput(prompt);
    // send immediately
    setTimeout(() => sendMessage(), 0);
  }

  return (
    <div className="flex h-screen bg-white text-gray-900">
      {/* Sidebar: shows logo, new chat button and placeholders for recent chats */}
      <aside className="w-64 border-r p-4 flex flex-col">
        {/* Placeholder logo. Replace public/intelnos-logo.png with your own. */}
        <img src="/intelnos-logo.png" alt="Intelnos" className="h-8 mb-6" />
        <button className="bg-[#5aa7ff] text-white rounded-lg px-4 py-2 mb-4">
          + New chat
        </button>
        <div className="flex-1 space-y-2 text-gray-500">
          <p>📊 Analisi Bitcoin</p>
          <p>📈 Report mercati</p>
        </div>
      </aside>

      {/* Main pane: show welcome screen or chat conversation */}
      <main className="flex-1 flex flex-col">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center flex-1">
            {/* Placeholder icon. Replace public/intelnos-icon.png with your own. */}
            <img src="/intelnos-icon.png" className="h-12 mb-4" alt="Icona Intelnos" />
            <h1 className="text-2xl font-bold mb-4 text-center">
              Migliora le decisioni con{' '}
              <span className="text-[#64d36a]">Intel Agent</span>
            </h1>
            <div className="w-full max-w-xl">
              <input
                className="w-full border rounded-xl p-4 text-lg shadow"
                placeholder="Scrivimi.. sono qui per te"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>
            <div className="flex flex-wrap gap-2 mt-4 justify-center">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  className="px-3 py-2 bg-gray-100 rounded-full text-sm hover:bg-gray-200"
                  onClick={() => sendQuickPrompt(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
            <div className="mt-8 text-sm text-gray-500 border-t pt-4 max-w-xl text-center">
              <strong>Disclaimer</strong>: Il tuo consulente AI addestrato per aiutarti a prendere decisioni migliori.
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((msg, index) => (
                <ChatBubble key={index} role={msg.role} content={msg.content} />
              ))}
            </div>
            <div className="p-4 border-t flex">
              <input
                className="flex-1 border rounded-xl p-3 mr-2"
                placeholder="Scrivi un messaggio..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <button
                className="bg-[#5aa7ff] text-white px-4 py-2 rounded-xl"
                onClick={sendMessage}
              >
                Invia
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
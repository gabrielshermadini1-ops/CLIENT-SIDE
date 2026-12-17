import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { sendChatMessage } from '../api/chat';
import UiIcon from './UiIcon';

const MAX_MESSAGE_LENGTH = 500;

const INITIAL_MESSAGES = [
  {
    id: 'welcome',
    role: 'model',
    text: 'გამარჯობა! გაქვს კითხვა ტელეფონთან დაკავშირებით ან ყიდვას აპირებ? მომწერე ბიუჯეტი ან სასურველი მახასიათებლები და დაგეხმარები საუკეთესო მოდელის არჩევაში.',
  },
];

const QUICK_PROMPTS = [
  'რომელი ტელეფონი ჯობია კამერისთვის?',
  'თამაშებისთვის რომელი მოდელი ავირჩიო?',
  'რომელია საუკეთესო ფასი/ხარისხით?',
];

function AiChatWidget({ isAuthenticated, token }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [remaining, setRemaining] = useState(null);
  const messagesEndRef = useRef(null);
  const idCounterRef = useRef(0);

  useEffect(() => {
    if (isOpen && isAuthenticated) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, isAuthenticated, messages, sending]);

  const sendMessageText = async (rawText) => {
    const text = rawText.trim();
    if (!text || sending || !isAuthenticated) return;

    if (text.length > MAX_MESSAGE_LENGTH) {
      setError(`მაქსიმალური სიგრძეა ${MAX_MESSAGE_LENGTH} სიმბოლო.`);
      return;
    }

    idCounterRef.current += 1;
    const userMsg = {
      id: `u-${idCounterRef.current}`,
      role: 'user',
      text,
    };

    const historyPayload = messages
      .filter((m) => m.id !== 'welcome')
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setError('');
    setSending(true);

    try {
      const response = await sendChatMessage(text, historyPayload, token);
      const replyText =
        response.data?.reply || 'პასუხის მიღება ვერ მოხერხდა.';

      idCounterRef.current += 1;
      setMessages((prev) => [
        ...prev,
        { id: `m-${idCounterRef.current}`, role: 'model', text: replyText },
      ]);

      if (typeof response.data?.remaining === 'number') {
        setRemaining(response.data.remaining);
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.message ||
        'AI ასისტენტთან დაკავშირება ვერ მოხერხდა.';
      setError(msg);
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessageText(input);
  };

  return (
    <div className="ai-widget-root">
      {isOpen && (
        <section
          className="ai-chat-panel"
          role="dialog"
          aria-label="ტელეფონების AI ასისტენტი"
        >
          <header className="ai-chat-header">
            <div className="ai-chat-title-wrap">
              <span className="ai-avatar" aria-hidden="true">
                <UiIcon name="bot" />
              </span>
              <div>
                <h3>ტელეფონების AI ასისტენტი</h3>
                <span className="ai-chat-sub">
                  {isAuthenticated
                    ? remaining !== null
                      ? `დარჩენილი ლიმიტი: ${remaining}`
                      : 'მხოლოდ სმარტფონების კონსულტაცია'
                    : 'საჭიროა ავტორიზაცია'}
                </span>
              </div>
            </div>
            <button
              type="button"
              className="ai-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="ჩატის დახურვა"
            >
              ×
            </button>
          </header>

          {!isAuthenticated ? (
            <div className="ai-locked-body">
              <div className="ai-locked-icon" aria-hidden="true">
                <UiIcon name="lock" />
              </div>
              <h4>ავტორიზაცია აუცილებელია</h4>
              <p>
                AI ასისტენტის გამოსაყენებლად და ტელეფონებზე კონსულტაციის
                მისაღებად გთხოვთ შეხვიდეთ ანგარიშზე ან გაიაროთ რეგისტრაცია.
              </p>
              <div className="ai-locked-actions">
                <Link
                  to="/login"
                  className="refresh-btn hero-btn"
                  onClick={() => setIsOpen(false)}
                >
                  შესვლა
                </Link>
                <Link
                  to="/register"
                  className="secondary-btn hero-link-btn"
                  onClick={() => setIsOpen(false)}
                >
                  რეგისტრაცია
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="ai-messages">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={
                      msg.role === 'user'
                        ? 'ai-bubble ai-bubble-user'
                        : 'ai-bubble ai-bubble-model'
                    }
                  >
                    {msg.text}
                  </div>
                ))}

                {messages.length === 1 && (
                  <div className="ai-quick-prompts">
                    {QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        className="ai-chip-btn"
                        onClick={() => sendMessageText(prompt)}
                        disabled={sending}
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                )}

                {sending && (
                  <div className="ai-bubble ai-bubble-model ai-typing">
                    ფიქრობს...
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {error && (
                <div className="ai-error-bar" role="alert">
                  {error}
                </div>
              )}

              <form className="ai-input-form" onSubmit={handleSubmit}>
                <div className="ai-input-row">
                  <input
                    type="text"
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    placeholder="დასვი კითხვა ტელეფონზე..."
                    maxLength={MAX_MESSAGE_LENGTH}
                    disabled={sending}
                    aria-label="შეტყობინება AI ასისტენტს"
                  />
                  <button
                    type="submit"
                    className="refresh-btn ai-send-btn"
                    disabled={sending || !input.trim()}
                  >
                    გაგზავნა
                  </button>
                </div>
                <span className="ai-char-count">
                  {input.length} / {MAX_MESSAGE_LENGTH}
                </span>
              </form>
            </>
          )}
        </section>
      )}

      <button
        type="button"
        className={isOpen ? 'ai-fab active' : 'ai-fab'}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label="AI ასისტენტის ჩატი"
      >
        <span aria-hidden="true">
          {isOpen ? '✕' : <UiIcon name="bot" />}
        </span>
        <span className="ai-fab-label">AI ასისტენტი</span>
      </button>
    </div>
  );
}

export default AiChatWidget;

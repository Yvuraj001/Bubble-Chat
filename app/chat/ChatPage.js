"use client";

import { redirect, useSearchParams } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import useSocket from "../hook/socket";
import Icon from "../components/Icon";
import notify from "../components/showToast";
import chkstatus from "../components/chkstatus";
import "./chat.css";

function Invite({ primary = false, room }) {
  const [copied, setCopied] = useState(false);
  const timeout = useRef(null);
  useEffect(() => () => clearTimeout(timeout.current), []);

  async function copyLink() {
    const url = new URL("/", window.location.origin);
    url.searchParams.set("room", room);
    try {
      await navigator.clipboard.writeText(url.href);
      setCopied(true);
      clearTimeout(timeout.current);
      timeout.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this invite link", url.href);
    }
  }

  return (
    <button
      type="button"
      className={primary ? "primary" : "invite"}
      onClick={copyLink}
      aria-label={copied ? "Link copied" : "Copy invite link"}
      aria-live="polite"
    >
      <Icon name={copied ? "check" : "link"} size={18} />
      {copied ? "Copied!" : primary ? "Copy invite link" : "Invite"}
    </button>
  );
}

function Quote({ reply, preview = false }) {
  return (
    <blockquote className="quote">
      <strong className="block truncate">
        {preview && "Replying to "}
        <bdi>{reply.sender}</bdi>
      </strong>
      <span className="line-clamp-2" dir="auto">
        {reply.text}
      </span>
    </blockquote>
  );
}

function Message({ msg, onReply }) {
  const { mine, sender, text, time, replyTo } = msg;
  return (
    <article className={mine ? "message mine" : "message"}>
      <div className="meta">
        <strong className="truncate">{mine ? "You" : sender}</strong>
        <time>{time}</time>
      </div>
      <div className="message-line">
        <div className="balloon">
          {replyTo && <Quote reply={replyTo} />}
          <p dir="auto">{text}</p>
        </div>
        <button
          type="button"
          className="icon-button reply"
          aria-label={`Reply to ${sender}`}
          title="Reply"
          onClick={() => onReply({ sender, text })}
        >
          <Icon name="reply" size={17} />
        </button>
      </div>
    </article>
  );
}

function Chat({ room, name }) {
  const { status, count, messages, send } = useSocket(room, name);
  const [history, setHistory] = useState([]);
  const [draft, setDraft] = useState("");
  const [reply, setReply] = useState(null);
  const [away, setAway] = useState(false);
  const chat = useRef(null);
  const stream = useRef(null);
  const input = useRef(null);
  const stickToEnd = useRef(true);
  const empty = !history.length && !messages.length;
  const presence = {
    connecting: "Connecting…",
    reconnecting: "Reconnecting…",
    offline: "Offline · retrying…",
    online: `${count} online`,
  }[status];
  const connected = status === "online";

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_MESSAGE_Server_URL) return;
    const controller = new AbortController();
    const url = new URL(process.env.NEXT_PUBLIC_MESSAGE_Server_URL, window.location.origin);
    url.searchParams.set("room", room);
    fetch(url, { signal: controller.signal, cache: "no-store" })
      .then((res) => res.json())
      .then(({ message }) => {
        if (Array.isArray(message)) {
          setHistory(message.map((msg) => ({ ...msg, mine: msg.sender === name })));
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) notify("Couldn’t load earlier messages.", true);
      });
    return () => controller.abort();
  }, [room, name]);

  useEffect(() => {
    if (status !== "offline" || !process.env.NEXT_PUBLIC_POST_URL) return;
    let active = true;
    chkstatus().then((online) => {
      if (active && !online) notify("Server unavailable. We’ll keep trying.", true);
    });
    return () => {
      active = false;
    };
  }, [status]);

  useEffect(() => {
    if (!reply) return;
    function dismiss(event) {
      if (event.key === "Escape" && !event.isComposing) setReply(null);
    }
    window.addEventListener("keydown", dismiss);
    return () => window.removeEventListener("keydown", dismiss);
  }, [reply]);

  const hasDraft = Boolean(draft);
  useEffect(() => {
    if (!hasDraft) return;
    const warn = (e) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [hasDraft]);

  function jumpToEnd() {
    const el = stream.current;
    if (el) el.scrollTop = el.scrollHeight;
  }

  // Some mobile browsers only shrink the visual viewport when the keyboard opens.
  useLayoutEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const { style } = chat.current;
    function fitChat() {
      // Let the browser pan freely when the user pinch-zooms.
      if (viewport.scale !== 1 || !viewport.height) return;
      style.setProperty("--visible-height", viewport.height + "px");
      style.setProperty("--visible-top", viewport.offsetTop + "px");
      // Apply the new bottom before a resize-induced scroll can mark us as reading history.
      if (stickToEnd.current) jumpToEnd();
    }
    fitChat();
    viewport.addEventListener("resize", fitChat);
    viewport.addEventListener("scroll", fitChat);
    return () => {
      viewport.removeEventListener("resize", fitChat);
      viewport.removeEventListener("scroll", fitChat);
    };
  }, []);

  // Keep the newest message in view as the keyboard or composer changes height.
  // Leave the reader in place when they are browsing earlier messages.
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      if (stickToEnd.current) jumpToEnd();
    });
    observer.observe(stream.current);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (stickToEnd.current) jumpToEnd();
  }, [messages, history]);

  function onScroll({ currentTarget: el }) {
    stickToEnd.current = el.scrollHeight - el.scrollTop - el.clientHeight < 60;
    setAway(!stickToEnd.current);
  }

  function onReply(target) {
    setReply(target);
    input.current.focus({ preventScroll: true });
  }

  function submit(event) {
    event.preventDefault();
    if (!draft.trim() || !send(draft.trim(), reply)) return;
    stickToEnd.current = true;
    setDraft("");
    setReply(null);
    input.current.focus({ preventScroll: true });
  }

  return (
    <main ref={chat} className="chat">
      <header className="room-bar">
        <Link href="/" className="leave" aria-label="Leave room" title="Leave room">
          <Icon name="back" />
          <span className="hidden sm:inline">Leave</span>
        </Link>
        <div className="min-w-0">
          <h1 title={room}>
            <Icon name="hash" size={17} />
            <span className="truncate" dir="auto">
              {room}
            </span>
          </h1>
          <div className="presence" role="status">
            <span className={`size-2 rounded-full ${!connected ? "bg-apricot" : "bg-[#8ed9ad]"}`} />
            {presence}
          </div>
        </div>
        <Invite room={room} />
      </header>

      <div className="stream" ref={stream} onScroll={onScroll}>
        {empty ? (
          <div className="empty">
            <div className="friends" aria-hidden="true" />
            <h2>
              {!connected ? "Joining the room…" : count === 1 ? "Your room is ready" : "Say hi!"}
            </h2>
            {!connected ? (
              <p>Waiting for a connection.</p>
            ) : count === 1 ? (
              <>
                <p>Share a link to bring your friends in.</p>
                <Invite room={room} primary />
              </>
            ) : (
              <p>Send the first message.</p>
            )}
          </div>
        ) : (
          <div className="thread" role="log" aria-label="Conversation">
            {history.map((msg, i) => (
              <Message key={i} msg={msg} onReply={onReply} />
            ))}
            {history.length > 0 && <div className="divider">You joined the room</div>}
            {messages.map((msg, i) => (
              <Message key={i} msg={msg} onReply={onReply} />
            ))}
          </div>
        )}
      </div>

      <footer className="composer-wrap">
        {away && (
          <button
            type="button"
            className="icon-button jump"
            aria-label="Latest messages"
            onClick={jumpToEnd}
          >
            <Icon name="down" />
          </button>
        )}
        {reply && (
          <div className="reply-preview">
            <span className="reply-badge">
              <Icon name="reply" size={19} />
            </span>
            <div role="status" id="reply-target" className="min-w-0">
              <Quote reply={reply} preview />
            </div>
            <button
              type="button"
              aria-label="Cancel reply"
              className="icon-button"
              onClick={() => onReply(null)}
            >
              <Icon name="close" size={18} />
            </button>
          </div>
        )}
        <form className="composer" autoComplete="off" onSubmit={submit}>
          <div className="compose-line">
            <textarea
              rows={1}
              ref={input}
              autoComplete="off"
              placeholder="Type a message…"
              aria-label="Message"
              aria-describedby={reply ? "reply-target" : undefined}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onPaste={(e) => {
                if (e.clipboardData.files.length) {
                  e.preventDefault();
                  notify("Only text messages are supported.", true);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  e.currentTarget.form.requestSubmit();
                }
              }}
            />
            <button type="submit" disabled={!connected || !draft.trim()} aria-label="Send message">
              <Icon name="send" size={22} />
            </button>
          </div>
        </form>
        <p className="identity truncate">
          Chatting as <strong>{name}</strong>
        </p>
      </footer>
    </main>
  );
}

export default function ChatPage() {
  const params = useSearchParams();
  const name = params.get("name")?.trim();
  const room = params.get("room")?.trim();
  if (!name || !room) redirect("/");
  return <Chat key={params.toString()} room={room} name={name} />;
}

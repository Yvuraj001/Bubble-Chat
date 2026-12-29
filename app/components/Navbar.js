"use client";

import { useRef } from "react";
import Link from "next/link";
import Icon from "./Icon";

export default function Navbar() {
  const help = useRef(null);

  return (
    <header className="site-header">
      <Link className="brand inline-flex items-center" href="/">
        <span className="brand-icon" aria-hidden="true" />
        bubble
      </Link>
      <nav aria-label="Main">
        <button type="button" className="nav-help" onClick={() => help.current.showModal()}>
          <Icon name="help" size={18} />
          How it works
        </button>
        <a
          href="https://github.com/Yvuraj001/Bubble-Chat"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Bubble on GitHub"
          className="nav-github"
        >
          <svg aria-hidden="true" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
          </svg>
        </a>
      </nav>
      <dialog ref={help} aria-labelledby="guide-title" className="guide">
        <div className="flex items-center justify-between gap-3">
          <h2 id="guide-title" className="text-2xl font-bold tracking-tight">
            How Bubble works
          </h2>
          <button
            type="button"
            onClick={() => help.current.close()}
            className="icon-button"
            aria-label="Close"
          >
            <Icon name="close" />
          </button>
        </div>
        <ol className="my-6 grid gap-5">
          <li>
            <Icon name="user" />
            <span>Choose a nickname and room name. Leave either blank to get a random one.</span>
          </li>
          <li>
            <Icon name="link" />
            <span>
              Share the invite link. Anyone with the link or room name can join and read earlier
              messages.
            </span>
          </li>
          <li>
            <Icon name="leave" />
            <span>When the last person leaves, Bubble clears the room’s messages.</span>
          </li>
        </ol>
        <button type="button" className="primary w-full" onClick={() => help.current.close()}>
          Got it
        </button>
      </dialog>
    </header>
  );
}

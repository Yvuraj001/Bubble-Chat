"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Icon from "./components/Icon";
import Navbar from "./components/Navbar";

function RoomForm({ sharedRoom = "" }) {
  const router = useRouter();
  const [handle, setHandle] = useState("");
  const [room, setRoom] = useState(sharedRoom);

  function enterRoom(random = false) {
    const name = handle.trim() || `guest-${Math.floor(100 + Math.random() * 900)}`;
    const roomName =
      (!random && room.trim()) ||
      `room-${crypto.getRandomValues(new Uint32Array(1))[0].toString(36)}`;
    try {
      localStorage.setItem("name", name);
      localStorage.setItem("roomName", roomName);
    } catch {
      // Links still work in browsers that block storage.
    }
    router.push(`/chat?${new URLSearchParams({ room: roomName, name })}`);
  }

  return (
    <form
      className="grid gap-3"
      autoComplete="off"
      onSubmit={(event) => {
        event.preventDefault();
        enterRoom();
      }}
    >
      <label className="entry-field">
        <Icon name="user" />
        <input
          aria-label="Your name"
          placeholder="Your name"
          autoComplete="off"
          value={handle}
          onChange={(e) => setHandle(e.target.value)}
        />
      </label>
      <label className="entry-field">
        <Icon name="hash" />
        <input
          aria-label="Room name"
          placeholder="Room name"
          autoCapitalize="none"
          autoComplete="off"
          spellCheck={false}
          value={room}
          onChange={(e) => setRoom(e.target.value)}
        />
      </label>
      <button className="primary mt-1" type="submit">
        Join room <Icon name="arrow" size={21} />
      </button>
      <button className="quiet-link mx-auto gap-2" type="button" onClick={() => enterRoom(true)}>
        <Icon name="shuffle" size={18} /> Start a random room
      </button>
    </form>
  );
}

function InviteForm() {
  const room = useSearchParams().get("room") || "";
  return <RoomForm key={room} sharedRoom={room} />;
}

export default function Page() {
  return (
    <div className="home">
      <Navbar />
      <main id="start" className="lobby">
        <div className="welcome">
          <h1>
            Pop in. <span>Say hi.</span>
          </h1>
          <p>Temporary chat rooms. No sign-up needed.</p>
          <Suspense fallback={<RoomForm />}>
            <InviteForm />
          </Suspense>
        </div>
        <div className="friends" aria-hidden="true" />
      </main>
    </div>
  );
}

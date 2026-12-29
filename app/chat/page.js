import { Suspense } from "react";
import ChatPage from "./ChatPage";

export const viewport = { interactiveWidget: "resizes-content" };

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="grid h-dvh place-content-center text-muted" role="status">
          Connecting…
        </div>
      }
    >
      <ChatPage />
    </Suspense>
  );
}

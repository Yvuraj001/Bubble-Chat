import { toast } from "react-toastify";

export default function notify(message, warning = false) {
  toast(
    <span className="flex min-w-0 items-center gap-3">
      <span className={`size-2 shrink-0 rounded-full ${warning ? "bg-apricot" : "bg-lilac"}`} />
      <span className="line-clamp-2 wrap-anywhere">{message}</span>
    </span>,
  );
}

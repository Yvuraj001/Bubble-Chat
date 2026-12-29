import "@fontsource-variable/dm-sans";
import { ToastContainer, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./globals.css";

export const metadata = {
  title: "Bubble Chat - Free Temporary Anonymous Chat Rooms",
  description:
    "Create temporary chat rooms instantly. No signup, no phone number, no app download. Share a link and start chatting in real time.",
  alternates: {
    canonical: "https://bubble-chat-wy6m.onrender.com",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ToastContainer
          position="top-center"
          autoClose={2400}
          hideProgressBar
          closeButton={false}
          closeOnClick
          pauseOnFocusLoss={false}
          theme="dark"
          transition={Slide}
          limit={2}
        />
        {children}
      </body>
    </html>
  );
}

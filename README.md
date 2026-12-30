# 💬 Bubble Chat

A real-time chat application built with Next.js and Socket.IO. (ui by ai, logic my me)

---
Demo : https://bubble-chat-nine.vercel.app/

## ⚙️ Environment Setup

### Frontend 

```env
NEXT_PUBLIC_POST_URL=http://localhost:4000/chk
NEXT_PUBLIC_Socket_Server_URL=http://localhost:4000
NEXT_PUBLIC_MESSAGE_Server_URL=http://localhost:4000/get_messages
NEXT_PUBLIC_Frontend_URL=http://localhost:3000
 
```

---

### Backend Variables

```env
PORT=4000
CLIENT_URL=https://your-frontend-url.com
REDIS_URL=yourlocalurl
```
---

### Some Yapping: 
```The point of this project was to learn Websockets, that i did by creating a Backend that manages message-relay, new person joining, cacheing messages for new user(trick to bypass some issues) et cetra-et cetra. UI was optional but by weekly credits were going waste. So i put them to use here in the frontend of this project.```

import { useState } from "react";
import { faker } from "@faker-js/faker";
import { useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";

// For demo purposes. In a real app, you'd have real user data.
const NAME = getOrSetFakeName();

export default function App() {
  const messages = useQuery(api.chat.getMessages);

  const sendMessage = useMutation(api.chat.sendMessage);

  const [newMessageText, setNewMessageText] = useState("");

  return (
    <main className="chat">
      <header>
        <h1>Convex Chat</h1>
        <p>
          Connected as <strong>{NAME}</strong>
        </p>
      </header>
      
      {messages?.map((message) => (
        <article
          key={message._id}
          className = {message.user === NAME ? "message-mine" : ""}
          >
            <div>{message.user}</div>
            <p>{message.body}</p>
          </article>
      ))}


      <form
        onSubmit={async (e) => {
          e.preventDefault();

          if (newMessageText.trim() === "") {
            return;
          }

          await sendMessage({
            user: NAME,
            body: newMessageText,
          });

          setNewMessageText("");
        }}
      >
        <input
          value={newMessageText}
          onChange={(e) => {
            setNewMessageText(e.target.value);
          }}
          placeholder="Write a message…"
          autoFocus
        />
        <button type="submit">Send</button>
      </form>
    </main>
  );
}

function getOrSetFakeName() {
  const NAME_KEY = "tutorial_name";
  const name = sessionStorage.getItem(NAME_KEY);

  if (!name) {
    const newName = faker.person.firstName();
    sessionStorage.setItem(NAME_KEY, newName);
    return newName;
  }

  return name;
}
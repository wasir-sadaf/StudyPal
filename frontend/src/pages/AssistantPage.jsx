import { useState } from "react";
import { AIChatBox } from "../components/shared/AIChatBox";
import { aiService } from "../services/aiService";

const starterMessages = [
  {
    role: "assistant",
    content: "Hi, I’m StudyPal. Ask me for a revision plan, productivity coaching, homework help, or a fast summary strategy."
  }
];

export const AssistantPage = () => {
  const [messages, setMessages] = useState(starterMessages);
  const [loading, setLoading] = useState(false);

  const handleSend = async (input) => {
    const nextMessages = [...messages, { role: "user", content: input }];
    setMessages(nextMessages);
    setLoading(true);
    try {
      const payload = nextMessages.map(({ role, content }) => ({ role, content }));
      const { data } = await aiService.chat(payload);
      setMessages([...nextMessages, { role: "assistant", content: data.data.reply }]);
    } finally {
      setLoading(false);
    }
  };

  return <AIChatBox messages={messages} onSend={handleSend} loading={loading} />;
};

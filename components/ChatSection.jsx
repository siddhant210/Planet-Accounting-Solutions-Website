import Chat from "./Chat";

export default function ChatSection() {
  return (
    <section id="ai" className="alt"><div className="w">
      <div className="eb">New · Planet AI</div><h2>Get answers about Tally in seconds</h2>
      <p className="sub">Planet AI answers common questions and hands you to our team by email when you need a person.</p>
      <Chat />
    </div></section>
  );
}
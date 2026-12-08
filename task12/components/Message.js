export default function Message({ message }) {
  if (!message) {
    return null;
  }

  return (
    <p className={`message message--${message.kind}`} role="alert">
      {message.text}
    </p>
  );
}

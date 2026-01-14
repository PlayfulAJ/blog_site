export default function Article({ title, date, content }) {
  return (
    <div>
      <h3>{title}</h3>
      <p>{date}</p>
      <p>{content}</p>
    </div>
  );
}

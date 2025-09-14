export default function Book({ bookAuthor, bookImage, bookTitle }) {
  return (
    <div className="w-64">
      <img src={bookImage} alt="book" className="w-full" />
      <h5>{bookTitle}</h5>
      <h6>{bookAuthor}</h6>
    </div>
  );
}

import React from "react";
import Book from "./Book";
import { booksData } from "./bookData";

function Books() {
  return (
    <div>
      <h1 className="text-4xl text-center font-semibold my-4">Books</h1>
      <div className="flex justify-around">
        {booksData.map((meriBooks) => {
          return <Book {...meriBooks} />;
        })}
        {/* <Book
          bookImage={firstBook.bookImage}
          bookTitle={firstBook.bookTitle}
          bookAuthor={firstBook.bookAuthor}
        />
        <Book
          bookImage={secondBook.bookImage}
          bookTitle={secondBook.bookTitle}
          bookAuthor={secondBook.bookAuthor}
        />
        <Book
          bookImage={thirdBook.bookImage}
          bookTitle={thirdBook.bookTitle}
          bookAuthor={thirdBook.bookAuthor}
        /> */}
      </div>
    </div>
  );
}

export default Books;

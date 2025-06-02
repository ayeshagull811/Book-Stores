import React, { useContext, useEffect, useState } from "react";
import BookDetails from "./BookDetails";
import Bookscontext from "../context/BookContext";
import { Link, useLocation } from "react-router-dom";

function BookLists() {
  const [data, setData] = useState([]);
  const { books } = useContext(Bookscontext);
  useEffect(() => {
    setData(books);
  }, []);

  return (
    <div className="bg-[url('https://media.istockphoto.com/id/929023224/vector/seamless-background-with-books.jpg?s=612x612&w=0&k=20&c=suJcI7JPdWMAB32Dlr3V1CPs3FCfgFkhSSuFuQN8bzw=')] bg-cover bg-center min-h-screen p-8">
      <div className="bg-white/70 rounded-xl p-6 max-w-3xl mx-auto shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Book Lists
        </h1>
        <div className="space-y-4">
          {data.map((element) => {
            return <BookDetails key={element.id} Data={element} />;
          })}
        </div>
        <div className="flex justify-between mt-6">
          <Link
            to="/"
            className="bg-blue-100 text-blue-800 px-4 py-2 rounded hover:bg-blue-200 hover:scale-105"
          >
            Back
          </Link>
          <Link
            to="/addbookname"
            className="bg-green-100 text-green-800 px-4 py-2 rounded hover:bg-green-200  hover:scale-105"
          >
            Add Books
          </Link>
        </div>
      </div>
    </div>
  );
}
export default BookLists;

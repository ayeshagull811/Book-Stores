import React from "react";
import { Link } from "react-router-dom";
function Home() {
  return (
    <div className="bg-[url('https://media.istockphoto.com/id/929023224/vector/seamless-background-with-books.jpg?s=612x612&w=0&k=20&c=suJcI7JPdWMAB32Dlr3V1CPs3FCfgFkhSSuFuQN8bzw=')] bg-cover bg-center h-screen flex flex-col items-center justify-center text-white gap-4">
      <h1 className="text-6xl font-bold text-pink-300">BOOK MANAGEMENT</h1>
      <div className="flex">
        <Link to="/booklist">
          <button className="bg-blue-100 text-blue-800 px-4 py-2 rounded hover:bg-blue-200 transition mt-20 mx-10">
            Book lists
          </button>
        </Link>
        <Link to="/addbookname">
          <button className="bg-green-100 text-green-800 px-4 py-2 rounded hover:bg-green-200 transition mt-20 mx-10">
            Add Books
          </button>
        </Link>
      </div>
    </div>
  );
}
export default Home;

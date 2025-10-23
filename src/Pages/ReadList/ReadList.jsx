import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { getStoredBook } from "../../Utility/addToDB";
import Book from "../Book/Book";

const ReadList = () => {
  const [readList, setReadList] = useState([]);

  const [Sort , setSort] = useState("");
  const data = useLoaderData();
  console.log(data);

  useEffect(() => {
    // Here you can fetch the read list from local storage or a database
    const storedBookData = getStoredBook();
    const convertedStoredBook = storedBookData.map((idStr) => parseInt(idStr));
    const myreadList = data.filter((book) =>
      convertedStoredBook.includes(book.bookId)
    );
    setReadList(myreadList);
  }, [data]);

  const handleSortChange = (type) => {
    setSort(type);

    if (type === "pages") {
      const sortedByPage = [...readList].sort((a, b) => a.totalPages - b.totalPages);
      setReadList(sortedByPage);
    }
    if (type === "ratings") {
      const sortedByRatings = [...readList].sort((a, b) => b.rating - a.rating);
      setReadList(sortedByRatings);
    }
  };
  return (
    <div>
      <details className="dropdown">
        <summary className="btn m-1">Sort By</summary>
        <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
          <li>
            <a onClick={()=>handleSortChange("pages")}>pages</a>
          </li>
          <li>
            <a onClick={()=>handleSortChange("ratings")}>ratings</a>
          </li>
        </ul>
      </details>

      <Tabs>
        <TabList>
          <Tab>Read Book List</Tab>
          <Tab>My Wish List</Tab>
        </TabList>

        <TabPanel>
          <h2>Your read books will be displayed here.{readList.length}</h2>
          {readList.map((book) => (
            <Book key={book.bookId} singleBook={book}></Book>
          ))}
        </TabPanel>
        <TabPanel>
          <h2>Your wish list books will be displayed here.</h2>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ReadList;

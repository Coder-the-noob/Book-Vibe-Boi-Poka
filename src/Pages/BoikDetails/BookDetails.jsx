import React from "react";
import { useLoaderData, useParams } from "react-router";
import { addToStoredDB } from "../../Utility/addToDB";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const MySwal = withReactContent(Swal);

const BookDetails = () => {
  const { id } = useParams();
  const bookId = parseInt(id);
  const data = useLoaderData();
  const singleBook = data.find((book) => book.bookId === bookId);
  console.log(singleBook);
  const { bookName, image } = singleBook || {};

  const handleMarkAsRead = (id) => {
    //start with id
    //where to store
    //array or collection
    //if book already marked as read
    //toast notification
    //if not add to the storage then push in the collection or array
    MySwal.fire({
      title: <p>Hello World</p>,
      didOpen: () => {
        // `MySwal` is a subclass of `Swal` with all the same instance & static methods
        MySwal.showLoading();
      },
    }).then(() => {
      return MySwal.fire(<p>Shorthand works too</p>);
    });

    addToStoredDB(id);
  };
  return (
    <div className="w-2/3 mx-auto">
      <img className="w-48" src={image} alt={bookName} />
      <h3>{bookName}</h3>

      <button
        onClick={() => handleMarkAsRead(id)}
        className="btn btn-accent m-2"
      >
        Mark as Read
      </button>
      <button className="btn btn-info m-2">Add to WishList</button>
    </div>
  );
};

export default BookDetails;

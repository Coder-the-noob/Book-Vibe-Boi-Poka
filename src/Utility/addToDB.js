const getStoredBook = () =>{
  const storedBooks = localStorage.getItem("readBooks");
  if(storedBooks){
   const parsedBooks = JSON.parse(storedBooks);
   return parsedBooks;
  }
  else{
    return [];
  }
}

const addToStoredDB = (id) =>{
    const storedBooks = getStoredBook();
   if(storedBooks.includes(id)){
      
     alert("Book already marked as read");
   }
   else{
       storedBooks.push(id);
       localStorage.setItem("readBooks", JSON.stringify(storedBooks));
   }
}

export {addToStoredDB,getStoredBook};
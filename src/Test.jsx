// src/App.js
import React, { useState, useEffect } from "react";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "../Firebase";
function Test() {
  const [names, setNames] = useState([]);
  const [uninames, setUniNames] = useState([]);
  
 const [stats, setStats] = useState({
  name: "",
  uniname: ""
});

//   // Fetch names from Firestore
   const fetchNames = async () => {
     const querySnapshot = await getDocs(collection(db, "users"));
     console.log("tets",querySnapshot);
     
     const namesList = querySnapshot.docs.map((doc) => ({
       id: doc.id,
       ...doc.data()
     }));
     setNames(namesList);
   };

  // Add name to Firestore
  const addName = async () => {
    try {
      await addDoc(collection(db, "users"), {
        name: "Rollno: 30320"
    });
    console.log("name added");
      
    //   fetchNames(); // refresh list after adding
    } catch (e) {
      console.error("Error adding document: ", e);
    }
  };

  // Page load hote hi fetch ho jaye
  useEffect(() => {
    fetchNames();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Firestore Names</h2>
      <button onClick={addName}>Add Zainab</button>

       <ul>
        {names.map((item) => (
          <li key={item.id}>{item.name}</li>
        ))} 
       </ul>
    </div>
  );
}

export default Test;
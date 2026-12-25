import React, { useState, useEffect } from "react";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "../Firebase";

function Fire() {
  const [stats, setStats] = useState([]);   // array, object nahi

  const fetchNames = async () => {
    const querySnapshot = await getDocs(collection(db, "myUsers"));
    const namesList = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data()
    }));
    setStats(namesList);   // seedha array set karein, wrap mat karein
  };

  const addName = async () => {
    try {
      await addDoc(collection(db, "myUsers"), {
        name: "Zainab",
        uniname: "RIUF",
        rollNo: "30320"
      });
      console.log("name added");
      fetchNames(); // refresh list after adding
    } catch (e) {
      console.error("Error adding document: ", e);
    }
  };

  useEffect(() => {
    fetchNames();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Firestore Names</h2>
      <button onClick={addName}>Add Zainab</button>

      <ul>
        {stats.map((item) => (
          <li key={item.id}>
            {item.name} - {item.uniname} - {item.rollNo}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Fire;
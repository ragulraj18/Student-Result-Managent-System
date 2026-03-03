import { useEffect, useState } from "react";
import axios from "axios";

export default function Result() {
  const [result, setResult] = useState(null);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    axios.get(`http://localhost:5000/api/result/${user.rollNumber}`)
      .then(res => setResult(res.data));
  }, []);

  if (!result) return <h3>No Result Found</h3>;

  return (
    <div>
      <h2>Your Result</h2>
      <p>Total: {result.total}</p>
    </div>
  );
}
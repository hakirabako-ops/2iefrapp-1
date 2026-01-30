"use client";
import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // empêche le rechargement
    alert(`Email saisi : ${email}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="newsletter">Newsletter</label>
        <input
          type="email"
          id="newsletter"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="hakira.bako@gmail.com"
          required
        />
      </div>

      <button type="submit">OK</button>
    </form>
  );
}
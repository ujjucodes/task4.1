import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Subscribed with email: ${email}`);
    setEmail(""); // reset input
  };

  return (
    <div className="newsletter my-5 p-4 text-center bg-light rounded">
      <h4>Subscribe to our Newsletter</h4>
      <form
        onSubmit={handleSubmit}
        className="d-flex justify-content-center align-items-center mt-3"
      >
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
          className="form-control me-2"
          style={{ maxWidth: "300px" }}
        />
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
}

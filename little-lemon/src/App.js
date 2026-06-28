import { useState } from "react";
import BookingForm from "./BookingForm";
import ConfirmedBooking from "./ConfirmedBooking";

function App() {
  const [submitted, setSubmitted] = useState(false);

  const submitForm = () => {
    setSubmitted(true);
  };

  return (
    <div className="App">
      <h1>Little Lemon Restaurant</h1>
      {!submitted ? (
        <BookingForm submitForm={submitForm} />
      ) : (
        <ConfirmedBooking />
      )}
    </div>
  );
}

export default App;

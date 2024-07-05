import logo from "./logo.svg";
import "./App.css";
import {
  useHydrogenPayment,
  HydrogenPaymentButton,
} from "@amoskeyz/hp-reactjs";

function App() {
  const options = {
    amount: 500, // REQUIRED
    email: "test@mail.com", // REQUIRED
    customerName: "John Doe", // REQUIRED
    meta: "ewr34we4w", // OPTIONAL
    token: "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX", // REQUIRED
    description: "Test description", // OPTIONAL
    currency: "NGN", // REQUIRED
    frequency: 1, // OPTIONAL
    isRecurring: false, // OPTIONAL
    autoStart: false, // OPTIONAL
    mode: "TEST", //REQUIRED
  };

  const onClose = (close) => {
    console.log(close);
  };
  const onSuccess = (response, closeCheckout) => {
    console.log(response);

    setTimeout(() => closeCheckout(), 2000);
  };

  const PayButton = () => {
    const initializePayment = useHydrogenPayment({
      ...options,
      onSuccess,
      onClose,
    });

    return <button onClick={() => initializePayment()}>Pay</button>;
  };
  return (
    <div className="App">
      {/* <PayButton /> */}
      <HydrogenPaymentButton
        text="Payment"
        className="text-primary"
        options={{ ...options, onSuccess, onClose, tr: "Er" }}
      />
    </div>
  );
}

export default App;

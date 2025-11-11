import { useState } from "react";
import { genTicket, sum } from "./helper";
import Ticket from "./Ticket";
import "./Lottery.css";

export default function Lottery({ n = 3, winningSum = 15 }) {
  const [ticket, setTicket] = useState(() => genTicket(n));
  const [result, setResult] = useState("");

  const isWinning = sum(ticket) === winningSum;

  const buyTicket = () => {
    const newTicket = genTicket(n);
    setTicket(newTicket);

    setResult(
      sum(newTicket) === winningSum
        ? "🎉 You WON! Lucky numbers!"
        : "😢 Try again!"
    );
  };

  return (
    <div className="lottery-container">
      <h1 className="lottery-title">🎰 Lucky Lottery 🎰</h1>

      <Ticket ticket={ticket} isWinning={isWinning} />

      <button className="lottery-button" onClick={buyTicket}>
        🎟️ Buy New Ticket
      </button>

      <div
        className={`lottery-result ${isWinning ? "win" : "lose"} ${
          result ? "show" : ""
        }`}
      >
        {result}
      </div>

      <p className="lottery-info">Sum of digits: {sum(ticket)}</p>
    </div>
  );
}

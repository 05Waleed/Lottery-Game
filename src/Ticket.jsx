import TicketNum from "./TicketNum";
import "./Ticket.css";

export default function Ticket({ ticket = [], isWinning }) {
  return (
    <div className={`Ticket ${isWinning ? "Ticket--win" : ""}`}>
      <p className="Ticket-label">Your Ticket</p>
      <div className="Ticket-numbers">
        {ticket.map((num, idx) => (
          <TicketNum num={num} key={idx} />
        ))}
      </div>
    </div>
  );
}

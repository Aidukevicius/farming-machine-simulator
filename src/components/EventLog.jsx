import './EventLog.css';

export function EventLog({ events }) {
  if (!events || events.length === 0) {
    return (
      <section className="event-log">
        <h2 className="event-log__title">Event Log</h2>
        <div className="event-log__empty">No events yet</div>
      </section>
    );
  }

  return (
    <section className="event-log">
      <h2 className="event-log__title">Event Log</h2>
      <ul className="event-log__list">
        {events.map((e, i) => (
          <li key={i} className={`event-log__item event-log__item--${e.type}`}>
            <span className="event-log__time">{e.time}</span>
            <span className="event-log__msg">{e.message}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import {
  DEMO_STEP,
  bookingDemoSteps,
  demoBookings,
  demoBusiness,
  demoMessages,
} from "../../data/bookingDemoSteps";

const LAST_STEP = bookingDemoSteps.length - 1;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event) => setReduced(event.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

function statusForNewBooking(step) {
  if (step >= DEMO_STEP.REMINDER) return "Reminder sent";
  if (step >= DEMO_STEP.DEPOSIT) return "Deposit paid";
  if (step >= DEMO_STEP.CONFIRMED) return "Confirmed";
  return "New request";
}

function BookingDemo() {
  const rootRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
  // Whether the first message has arrived in the current loop
  const [arrived, setArrived] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(
    () => document.visibilityState === "visible"
  );

  // Pause when the demo is off-screen
  useEffect(() => {
    const node = rootRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Pause when the browser tab is hidden
  useEffect(() => {
    const onVisibility = () =>
      setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const running = inView && pageVisible && !reducedMotion;

  // Advance one step at a time; loop back to the start after the last step
  useEffect(() => {
    if (!running) return undefined;
    const timer = setTimeout(() => {
      if (step >= LAST_STEP) {
        setArrived(false);
        setStep(0);
      } else {
        setStep(step + 1);
      }
    }, bookingDemoSteps[step].duration);
    return () => clearTimeout(timer);
  }, [running, step]);

  // At the start of each loop, let the first message arrive after a short pause
  useEffect(() => {
    if (!running || step !== 0 || arrived) return undefined;
    const timer = setTimeout(() => setArrived(true), 450);
    return () => clearTimeout(timer);
  }, [running, step, arrived]);

  // With reduced motion, show the finished state without animating
  const shown = reducedMotion ? LAST_STEP : step;
  const reached = (id) => shown >= id;
  const messageArrived = reducedMotion || shown > 0 || arrived;

  const confirmedCount = demoBookings.filter(
    (booking) => !booking.isNew || reached(DEMO_STEP.CONFIRMED)
  ).length;

  return (
    <figure className="yc-demo" ref={rootRef}>
      <p className="yc-sr-only">
        Demo with example data: a customer asks for a booking on WhatsApp.
        The request is added to the salon’s bookings, confirmed, the
        deposit is paid and a reminder is sent automatically, so nothing
        gets lost.
      </p>

      <div className="yc-demo-panel" aria-hidden="true">
        <div className="yc-panel-top">
          <span className="yc-panel-indicator" />
          <span>BOOKING DEMO</span>
          <span className="yc-panel-index">EXAMPLE DATA</span>
        </div>

        <div className="yc-demo-body">
          {/* Messages column */}
          <div className="yc-demo-messages">
            <span className="yc-demo-label">Messages</span>

            <div
              className={`yc-demo-bubble yc-demo-bubble--in ${
                messageArrived ? "is-visible" : ""
              }`}
            >
              <span className="yc-demo-source">
                {demoMessages.incoming.source} · {demoMessages.incoming.from}
              </span>
              {demoMessages.incoming.text}
            </div>

            <div
              className={`yc-demo-bubble yc-demo-bubble--out ${
                reached(DEMO_STEP.CONFIRMED) ? "is-visible" : ""
              }`}
            >
              <span className="yc-demo-source">Automatic reply</span>
              {demoMessages.reply}
            </div>

            <div
              className={`yc-demo-bubble yc-demo-bubble--out ${
                reached(DEMO_STEP.REMINDER) ? "is-visible" : ""
              }`}
            >
              <span className="yc-demo-source">Automatic reminder</span>
              {demoMessages.reminder}
            </div>
          </div>

          {/* Dashboard column */}
          <div className="yc-demo-dashboard">
            <div className="yc-demo-dashboard-top">
              <div>
                <span className="yc-demo-label">{demoBusiness.name}</span>
                <strong>{demoBusiness.day}</strong>
              </div>
              <span className="yc-demo-count">
                {confirmedCount} booked · 0 missed
              </span>
            </div>

            <ul className="yc-demo-bookings">
              {demoBookings.map((booking) => {
                const status = booking.isNew
                  ? statusForNewBooking(shown)
                  : booking.status;
                const isVisible = !booking.isNew || reached(DEMO_STEP.ADDED);
                const isHighlighted =
                  booking.isNew && reached(DEMO_STEP.ADDED) && shown < LAST_STEP;

                return (
                  <li
                    key={booking.time}
                    className={`yc-demo-booking ${isVisible ? "is-visible" : ""} ${
                      isHighlighted ? "is-highlighted" : ""
                    }`}
                  >
                    <span className="yc-demo-time">{booking.time}</span>
                    <span className="yc-demo-client">
                      <strong>{booking.client}</strong>
                      {booking.service}
                    </span>
                    <span
                      className={`yc-demo-status yc-demo-status--${status
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                    >
                      {status}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <figcaption>
        <ol className="yc-demo-steps">
          {bookingDemoSteps.map((item) => (
            <li
              key={item.id}
              className={item.id === shown ? "is-current" : ""}
              aria-current={item.id === shown ? "step" : undefined}
            >
              <span>{String(item.id + 1).padStart(2, "0")}</span>
              {item.caption}
            </li>
          ))}
        </ol>
        <span className="yc-demo-note">
          Demo with example data. Not a real business.
        </span>
      </figcaption>
    </figure>
  );
}

export default BookingDemo;

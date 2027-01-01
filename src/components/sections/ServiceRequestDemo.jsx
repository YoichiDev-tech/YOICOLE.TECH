import { useEffect, useRef, useState } from "react";
import {
  DEMO_STEP,
  demoBusiness,
  demoJobs,
  demoRequest,
  serviceRequestSteps,
} from "../../data/serviceRequestDemoData";

const LAST_STEP = serviceRequestSteps.length - 1;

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

function ServiceRequestDemo() {
  const rootRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [step, setStep] = useState(DEMO_STEP.REQUEST_RECEIVED);
  const [requestArrived, setRequestArrived] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(
    () => document.visibilityState === "visible"
  );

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

  useEffect(() => {
    const onVisibility = () =>
      setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const running = inView && pageVisible && !reducedMotion;

  useEffect(() => {
    if (!running) return undefined;

    const timer = setTimeout(() => {
      if (step >= LAST_STEP) {
        setRequestArrived(false);
        setStep(DEMO_STEP.REQUEST_RECEIVED);
      } else {
        setStep((current) => current + 1);
      }
    }, serviceRequestSteps[step].duration);

    return () => clearTimeout(timer);
  }, [running, step]);

  useEffect(() => {
    if (!running || step !== DEMO_STEP.REQUEST_RECEIVED || requestArrived) {
      return undefined;
    }

    const timer = setTimeout(() => setRequestArrived(true), 450);
    return () => clearTimeout(timer);
  }, [running, step, requestArrived]);

  const shown = reducedMotion ? LAST_STEP : step;
  const reached = (id) => shown >= id;
  const requestIsVisible = reducedMotion || shown > DEMO_STEP.REQUEST_RECEIVED || requestArrived;
  const activityIsVisible = shown > DEMO_STEP.REQUEST_RECEIVED;
  const jobsTracked = demoJobs.filter(
    (job) => !job.isNew || reached(DEMO_STEP.REQUEST_LOGGED)
  ).length;

  return (
    <figure
      className={`yc-demo ${reducedMotion ? "yc-demo--reduced-motion" : ""}`}
      ref={rootRef}
    >
      <p className="yc-sr-only">
        Illustrative workflow with fictional example data. A customer submits a
        maintenance request to Northstar Services. The request is logged,
        assigned to Daniel Tan, marked in progress and completed, then the
        customer is notified. No live system or notification integration is
        connected.
      </p>

      <div className="yc-demo-panel" aria-hidden="true">
        <div className="yc-panel-top">
          <span className="yc-panel-indicator" />
          <span>SERVICE REQUEST DEMO</span>
          <span className="yc-panel-index">FICTIONAL EXAMPLE DATA</span>
        </div>

        <div className="yc-demo-body">
          <div className="yc-demo-activity">
            <span className="yc-demo-label">Request and activity</span>

            <div
              className={`yc-demo-bubble yc-demo-bubble--in ${
                requestIsVisible ? "is-visible" : ""
              }`}
            >
              <span className="yc-demo-source">
                Customer request · {demoRequest.reference}
              </span>
              <p className="yc-demo-request-customer">
                {demoRequest.customer} · {demoRequest.location}
              </p>
              <strong className="yc-demo-request-type">{demoRequest.type}</strong>
              <p className="yc-demo-request-description">
                {demoRequest.description}
              </p>
            </div>

            <div
              className={`yc-demo-bubble yc-demo-bubble--out ${
                activityIsVisible ? "is-visible" : ""
              }`}
            >
              <span className="yc-demo-source">Workflow update</span>
              {serviceRequestSteps[shown].activity}
            </div>
          </div>

          <div className="yc-demo-dashboard">
            <div className="yc-demo-dashboard-top">
              <div>
                <span className="yc-demo-label">{demoBusiness.name}</span>
                <strong>{demoBusiness.subtitle}</strong>
              </div>
              <span className="yc-demo-count">
                {jobsTracked} jobs tracked
              </span>
            </div>

            <ul className="yc-demo-jobs">
              {demoJobs.map((job) => {
                const status = job.isNew
                  ? serviceRequestSteps[shown].jobStatus
                  : job.status;
                const isVisible =
                  !job.isNew || reached(DEMO_STEP.REQUEST_LOGGED);
                const assignee = job.isNew
                  ? serviceRequestSteps[shown].assignee
                  : job.assignee;
                const isHighlighted =
                  job.isNew && shown < DEMO_STEP.CUSTOMER_UPDATED;

                return (
                  <li
                    key={job.reference}
                    className={`yc-demo-job ${isVisible ? "is-visible" : ""} ${
                      isHighlighted && isVisible ? "is-highlighted" : ""
                    }`}
                    aria-hidden={!isVisible}
                  >
                    <span className="yc-demo-ref">{job.reference}</span>
                    <span className="yc-demo-job-details">
                      <strong>{job.isNew ? demoRequest.type : job.type}</strong>
                      <span>{assignee}</span>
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
          {serviceRequestSteps.map((item) => (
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
          Illustrative demonstration using fictional example data. No live
          system or notification integration.
        </span>
      </figcaption>
    </figure>
  );
}

export default ServiceRequestDemo;

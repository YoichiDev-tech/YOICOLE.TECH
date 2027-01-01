// Fictional UI-only data for the service request workflow demonstration.
export const DEMO_STEP = {
  REQUEST_RECEIVED: 0,
  REQUEST_LOGGED: 1,
  JOB_ASSIGNED: 2,
  IN_PROGRESS: 3,
  COMPLETED: 4,
  CUSTOMER_UPDATED: 5,
};

export const serviceRequestSteps = [
  {
    id: DEMO_STEP.REQUEST_RECEIVED,
    caption: "Request received",
    activity: "A new maintenance request is received.",
    jobStatus: "Received",
    assignee: "Unassigned",
    duration: 2600,
  },
  {
    id: DEMO_STEP.REQUEST_LOGGED,
    caption: "Request logged",
    activity: "Request NS-2048 is logged on the operations dashboard.",
    jobStatus: "Logged",
    assignee: "Unassigned",
    duration: 2400,
  },
  {
    id: DEMO_STEP.JOB_ASSIGNED,
    caption: "Job assigned",
    activity: "Job NS-2048 is assigned to Daniel Tan.",
    jobStatus: "Assigned",
    assignee: "Daniel Tan",
    duration: 2400,
  },
  {
    id: DEMO_STEP.IN_PROGRESS,
    caption: "Work in progress",
    activity: "Daniel Tan starts work. The job status is updated.",
    jobStatus: "In progress",
    assignee: "Daniel Tan",
    duration: 2600,
  },
  {
    id: DEMO_STEP.COMPLETED,
    caption: "Job completed",
    activity: "Job NS-2048 is marked complete.",
    jobStatus: "Completed",
    assignee: "Daniel Tan",
    duration: 2400,
  },
  {
    id: DEMO_STEP.CUSTOMER_UPDATED,
    caption: "Customer updated",
    activity: "The customer is notified that the request is complete.",
    jobStatus: "Completed",
    assignee: "Daniel Tan",
    duration: 3600,
  },
];

export const demoBusiness = {
  name: "Northstar Services",
  subtitle: "Singapore service operations",
};

export const demoRequest = {
  reference: "NS-2048",
  customer: "Jamie Lim",
  location: "Central Singapore, Office Level 4",
  type: "Air-conditioning repair",
  description: "Air-con unit leaking near the reception area.",
};

export const demoJobs = [
  {
    reference: "NS-2042",
    type: "Drain inspection",
    assignee: "Priya",
    status: "In progress",
  },
  {
    reference: "NS-2045",
    type: "Door closer repair",
    assignee: "Marcus",
    status: "Assigned",
  },
  {
    reference: "NS-2047",
    type: "Pump inspection",
    assignee: "Daniel",
    status: "Completed",
  },
  {
    reference: "NS-2048",
    type: "Air-con repair",
    assignee: "Unassigned",
    status: "Logged",
    isNew: true,
  },
];

export type Priority = "high" | "medium" | "low";
export type Status = "todo" | "in_progress" | "done";

export interface ActionItem {
  id: string;
  task: string;
  owner: string;
  ownerInitials: string;
  ownerColor: string;
  dueDate: string;
  priority: Priority;
  status: Status;
}

export const actionItems: ActionItem[] = [
  {
    id: "1",
    task: "Deliver onboarding wireframes",
    owner: "Marcus Torres",
    ownerInitials: "MT",
    ownerColor: "#8b5cf6",
    dueDate: "Thu, Jun 19",
    priority: "high",
    status: "in_progress",
  },
  {
    id: "2",
    task: "Lead analytics dashboard sprint",
    owner: "Priya Nair",
    ownerInitials: "PN",
    ownerColor: "#10b981",
    dueDate: "Ongoing",
    priority: "high",
    status: "in_progress",
  },
  {
    id: "3",
    task: "Send design review calendar invite",
    owner: "James Liu",
    ownerInitials: "JL",
    ownerColor: "#f59e0b",
    dueDate: "Today",
    priority: "high",
    status: "todo",
  },
  {
    id: "4",
    task: "Brief legal on data residency requirements",
    owner: "Sarah Kim",
    ownerInitials: "SK",
    ownerColor: "#0369a1",
    dueDate: "Fri, Jun 20",
    priority: "medium",
    status: "todo",
  },
  {
    id: "5",
    task: "Update Q3 roadmap in Notion",
    owner: "Sarah Kim",
    ownerInitials: "SK",
    ownerColor: "#0369a1",
    dueDate: "Wed, Jun 18",
    priority: "medium",
    status: "done",
  },
];

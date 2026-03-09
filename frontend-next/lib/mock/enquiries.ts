import { Enquiry } from "@/lib/types";

export const enquiries: Enquiry[] = [
  {
    id: "e1",
    vehicleId: "v1",
    dealerId: "d1",
    name: "James Cooper",
    email: "james@example.com",
    phone: "07700000123",
    message: "Is this available for viewing on Saturday?",
    status: "NEW",
    createdAt: "2026-03-01T12:00:00.000Z"
  },
  {
    id: "e2",
    vehicleId: "v2",
    dealerId: "d1",
    name: "Emily Ross",
    email: "emily@example.com",
    phone: "07700000456",
    message: "Can you share service history details?",
    status: "CONTACTED",
    createdAt: "2026-03-02T10:20:00.000Z"
  },
  {
    id: "e3",
    vehicleId: "v4",
    dealerId: "d2",
    name: "Rahul Patel",
    email: "rahul@example.com",
    phone: "07700000789",
    message: "Interested in finance options.",
    status: "NEGOTIATION",
    createdAt: "2026-03-02T18:20:00.000Z"
  }
];

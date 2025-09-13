// Mock data based on the Excel dataset
export interface User {
  id: number;
  name: string;
  phone: string;
  email: string;
  status: "active" | "inactive";
}

export interface Plan {
  id: number;
  name: string;
  price: number;
  autoRenewalAllowed: boolean;
  status: "Active" | "Inactive";
  description?: string;
  type?: "Fibernet" | "Broadband Copper";
  dataQuota?: string;
}

export interface Subscription {
  id: number;
  subscriptionType: "monthly" | "yearly";
  productId: number;
  userId: number;
  status: "active" | "PAUSED" | "cancelled";
  startDate: string;
  lastBilledDate: string;
  lastRenewedDate: string;
  terminatedDate?: string;
  graceTime: number;
}

export interface BillingRecord {
  id: number;
  subscriptionId: number;
  amount: number;
  billingDate: string;
  paymentStatus: "paid" | "pending" | "failed";
}

export interface SubscriptionEvent {
  id: number;
  subscriptionId: number;
  previousState: string;
  currentState: string;
  event: string;
  eventDate: string;
}

// Sample data based on your dataset
export const mockUsers: User[] = [
  { id: 1, name: "User1", phone: "1234567801", email: "user1@example.com", status: "active" },
  { id: 2, name: "User2", phone: "1234567802", email: "user2@example.com", status: "inactive" },
  { id: 3, name: "User3", phone: "1234567803", email: "user3@example.com", status: "inactive" },
  { id: 4, name: "User4", phone: "1234567804", email: "user4@example.com", status: "active" },
  { id: 5, name: "User5", phone: "1234567805", email: "user5@example.com", status: "inactive" },
  // Add more users from your dataset...
];

export const mockPlans: Plan[] = [
  { 
    id: 1, 
    name: "Fibernet Basic", 
    price: 57.65, 
    autoRenewalAllowed: false, 
    status: "Active",
    type: "Fibernet",
    dataQuota: "100 GB",
    description: "High-speed fiber internet for basic needs"
  },
  { 
    id: 2, 
    name: "Copper Standard", 
    price: 15.30, 
    autoRenewalAllowed: true, 
    status: "Active",
    type: "Broadband Copper",
    dataQuota: "50 GB",
    description: "Reliable copper broadband for everyday use"
  },
  { 
    id: 3, 
    name: "Fibernet Premium", 
    price: 73.86, 
    autoRenewalAllowed: true, 
    status: "Active",
    type: "Fibernet",
    dataQuota: "500 GB",
    description: "High-speed fiber with generous data allowance"
  },
  { 
    id: 4, 
    name: "Copper Business", 
    price: 27.82, 
    autoRenewalAllowed: true, 
    status: "Active",
    type: "Broadband Copper",
    dataQuota: "200 GB",
    description: "Business-grade copper connection"
  },
  // Add more plans...
];

export const mockSubscriptions: Subscription[] = [
  {
    id: 1,
    subscriptionType: "monthly",
    productId: 46,
    userId: 61,
    status: "PAUSED",
    startDate: "2024-04-20",
    lastBilledDate: "2024-01-20",
    lastRenewedDate: "2024-09-06",
    graceTime: 5
  },
  {
    id: 2,
    subscriptionType: "monthly",
    productId: 35,
    userId: 37,
    status: "active",
    startDate: "2024-08-24",
    lastBilledDate: "2024-03-19",
    lastRenewedDate: "2024-10-29",
    graceTime: 5
  },
  // Add more subscriptions...
];

export const mockBillingRecords: BillingRecord[] = [
  {
    id: 1,
    subscriptionId: 54,
    amount: 308.56,
    billingDate: "2024-01-04",
    paymentStatus: "paid"
  },
  {
    id: 2,
    subscriptionId: 52,
    amount: 200.11,
    billingDate: "2024-05-26",
    paymentStatus: "paid"
  },
  // Add more billing records...
];

// Utility functions
export const getActiveSubscriptions = () => 
  mockSubscriptions.filter(sub => sub.status === "active");

export const getPausedSubscriptions = () => 
  mockSubscriptions.filter(sub => sub.status === "PAUSED");

export const getActiveUsers = () => 
  mockUsers.filter(user => user.status === "active");

export const getPlanById = (id: number) => 
  mockPlans.find(plan => plan.id === id);

export const getUserById = (id: number) => 
  mockUsers.find(user => user.id === id);

export const getSubscriptionsByUserId = (userId: number) => 
  mockSubscriptions.filter(sub => sub.userId === userId);

export const getBillingBySubscriptionId = (subscriptionId: number) => 
  mockBillingRecords.filter(record => record.subscriptionId === subscriptionId);
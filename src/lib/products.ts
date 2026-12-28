/**
 * What Sideplate offers today and what is still planned. The Products and
 * Company Verification pages both read from here. Only list something as live
 * once it works on the deployed site.
 */
export const liveProducts = [
  {
    name: "QR ordering",
    audience: "For guests at the table",
    copy: "One code per table opens the menu in the browser. Guests choose dishes, place an order on the table's bill and follow its status without installing anything or creating an account.",
    points: ["No app, no account", "One bill per table", "Waiter call and order status"],
    href: "/order/table-12",
    cta: "Try table 12",
  },
  {
    name: "Kitchen display",
    audience: "For the pass and the kitchen",
    copy: "Every ticket arrives in one queue the moment it is placed. Tickets move from new to ready with one tap, and nothing is shouted across the room or re-keyed from paper.",
    points: ["Live ticket queue", "Kitchen notes", "Marked ready, cleared once"],
    href: "/login",
    cta: "Open the dashboard",
  },
  {
    name: "Service dashboard",
    audience: "For owners, managers and the front desk",
    copy: "The whole room in one place: which tables are seated, what each owes, and the dishes that are sold out. Print or download a QR code for every table from the same screen.",
    points: ["Table and bill overview", "Menu availability", "Table QR codes"],
    href: "/login",
    cta: "See the dashboard",
  },
];

export const plannedFeatures = [
  "Orders that travel from a guest's phone to the kitchen's own screen",
  "One bill shared by several phones at the same table",
  "Online payment by card, bank transfer and USSD",
  "Staff accounts with roles and permissions",
  "Service that keeps running when the internet drops",
];

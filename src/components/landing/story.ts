// The home page's sample data. Every picture on it reads from here, so a job has the same property, contractor, number
// and dates wherever it turns up: Pelham Court is added in step 1, Marcus Hill in step 2, and the water heater they
// share is written up, sent, worked on in the hero's phone and waiting for review on the dashboard.

export type StoryItem = { text: string; done?: boolean; priority?: "HIGH" };
export type StoryArea = { name: string; items: StoryItem[] };
export type StoryJob = {
    number: string;
    title: string;
    property: string;
    place: string;
    cityLine: string;
    contractor: string;
    due: string;
    status: "DRAFT" | "SENT" | "IN_PROGRESS" | "COMPLETED" | "CLOSED";
    late?: string;
};

export const OFFICE = "Oakridge Property Management";

export const PROPERTY = {
    name: "Pelham Court",
    type: "Apartment",
    street: "300 Pelham Ct",
    city: "Greenville",
    state: "SC",
    zip: "29601",
    units: ["1", "2", "3", "4"],
};

export const CONTRACTOR = {
    first: "Marcus",
    last: "Hill",
    name: "Marcus Hill",
    company: "Hill Plumbing & Drain",
    phone: "(864) 555-0101",
    email: "marcus@hillplumbing.example.com",
};

export const TENANT = { name: "Kevin Nguyen", phone: "(864) 555-0114" };

export const HEATER: StoryJob = {
    number: "2026-1028",
    title: "Water heater replacement",
    property: "Pelham Court, Unit 2",
    place: "300 Pelham Ct, Unit 2",
    cityLine: "Greenville, SC 29601",
    contractor: CONTRACTOR.name,
    due: "Nov 19, 2026",
    status: "IN_PROGRESS",
};

const HEATER_WORK = [
    "Shut off water and gas, confirm the leak",
    "Drain and remove the old 50 gal heater",
    "Install the new heater with expansion tank",
    "Replace gas flex line and sediment trap",
    "Schedule the county inspection",
];

// The water heater's one area, with the first `done` items checked off.
export function heaterArea(done: number): StoryArea {
    return {
        name: "Utility closet",
        items: HEATER_WORK.map((text, i) => ({ text, done: i < done, priority: i === 0 ? "HIGH" : undefined })),
    };
}

export const REPAINT: StoryJob = {
    number: "2026-1022",
    title: "Repaint between leases",
    property: "College Ave Condos, Unit A2",
    place: "140 College Ave, Unit A2",
    cityLine: "Greenville, SC 29601",
    contractor: "Keisha Grant",
    due: "Nov 25, 2026",
    status: "IN_PROGRESS",
};

export const REPAINT_AREAS: StoryArea[] = [
    {
        name: "Living room",
        items: [
            { text: "Patch and sand all nail holes", done: true },
            { text: "Paint walls, two coats", done: true },
            { text: "Paint baseboards and door casings", priority: "HIGH" },
        ],
    },
    { name: "Bedroom", items: [{ text: "Paint walls, two coats", done: true }, { text: "Touch up the closet doors" }] },
];

export const LEAK: StoryJob = {
    number: "2026-1024",
    title: "Leak under kitchen sink",
    property: "Augusta St Duplex, Unit A",
    place: "812 Augusta St, Unit A",
    cityLine: "Greenville, SC 29605",
    contractor: CONTRACTOR.name,
    due: "Nov 13, 2026",
    status: "CLOSED",
};

export const GROUNDS: StoryJob = {
    number: "2026-1026",
    title: "Fall grounds cleanup",
    property: "Pelham Court",
    place: "300 Pelham Ct",
    cityLine: "Greenville, SC 29601",
    contractor: "Greg Lawson",
    due: "Nov 24, 2026",
    status: "SENT",
};

export const LISTING: StoryJob = {
    number: "2026-1029",
    title: "Pre-listing repairs",
    property: "Queen St House",
    place: "112 Queen St",
    cityLine: "Greenville, SC 29611",
    contractor: "Tom Baker",
    due: "Nov 30, 2026",
    status: "DRAFT",
};

export const EXHAUST: StoryJob = {
    number: "2026-1021",
    title: "Bathroom exhaust fan",
    property: "North Main Lofts, Unit 201",
    place: "620 N Main St, Unit 201",
    cityLine: "Greenville, SC 29609",
    contractor: "Tom Baker",
    due: "Nov 11, 2026",
    status: "IN_PROGRESS",
    late: "8 days overdue",
};

export const ROACHES: StoryJob = {
    number: "2026-1023",
    title: "Roach treatment",
    property: "Whitehall Duplex, Unit B",
    place: "907 Whitehall Rd, Unit B",
    cityLine: "Greenville, SC 29609",
    contractor: "Jeff Morgan",
    due: "Nov 13, 2026",
    status: "SENT",
    late: "6 days overdue",
};

// What Fox Bot makes of the description in its picture.
export const FOX_BOT_JOB: StoryJob = {
    number: "2026-1030",
    title: "Kitchen sink leak and tub recaulking",
    property: "Pelham Court, Unit 4",
    place: "300 Pelham Ct, Unit 4",
    cityLine: "Greenville, SC 29601",
    contractor: CONTRACTOR.name,
    due: "Nov 20, 2026",
    status: "DRAFT",
};

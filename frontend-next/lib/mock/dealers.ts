import { Dealer } from "@/lib/types";

export const dealers: Dealer[] = [
  {
    id: "d1",
    slug: "city-motors-london",
    name: "City Motors London",
    city: "London",
    postcode: "E1 6AN",
    phone: "020 1234 5678",
    email: "info@citymotors.co.uk",
    logo: "https://picsum.photos/seed/dealer1/120/120",
    description: "Trusted used car specialist in central London.",
    status: "ACTIVE"
  },
  {
    id: "d2",
    slug: "northside-autos-leeds",
    name: "Northside Autos",
    city: "Leeds",
    postcode: "LS1 2AB",
    phone: "0113 987 6543",
    email: "sales@northsideautos.co.uk",
    logo: "https://picsum.photos/seed/dealer2/120/120",
    description: "Quality hatchbacks and family SUVs with warranty.",
    status: "ACTIVE"
  },
  {
    id: "d3",
    slug: "southern-cars-birmingham",
    name: "Southern Cars",
    city: "Birmingham",
    postcode: "B1 1AA",
    phone: "0121 444 7777",
    email: "hello@southerncars.co.uk",
    logo: "https://picsum.photos/seed/dealer3/120/120",
    description: "Large stock of approved used cars and vans.",
    status: "PENDING"
  }
];

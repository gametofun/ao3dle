export interface Ship {
  id: string;
  name: string;
  fandom: string;
  works: number;
  image: string; // Path to image import
  type: "slash" | "femslash" | "gen" | "het" | "poly";
}

// Import images
import destiel from "@/assets/images/ships/destiel.jpg";
import drarry from "@/assets/images/ships/drarry.jpg";
import johnlock from "@/assets/images/ships/johnlock.jpg";
import sterek from "@/assets/images/ships/sterek.jpg";
import ineffable from "@/assets/images/ships/ineffable.jpg";
import stucky from "@/assets/images/ships/stucky.jpg";
import wolfstar from "@/assets/images/ships/wolfstar.jpg";
import bakudeku from "@/assets/images/ships/bakudeku.jpg";

export const ships: Ship[] = [
  {
    id: "destiel",
    name: "Castiel/Dean Winchester",
    fandom: "Supernatural",
    works: 105322,
    image: destiel,
    type: "slash",
  },
  {
    id: "drarry",
    name: "Draco Malfoy/Harry Potter",
    fandom: "Harry Potter",
    works: 64693,
    image: drarry,
    type: "slash",
  },
  {
    id: "johnlock",
    name: "Sherlock Holmes/John Watson",
    fandom: "Sherlock (TV)",
    works: 63810,
    image: johnlock,
    type: "slash",
  },
  {
    id: "sterek",
    name: "Derek Hale/Stiles Stilinski",
    fandom: "Teen Wolf",
    works: 63483,
    image: sterek,
    type: "slash",
  },
  {
    id: "ineffable",
    name: "Aziraphale/Crowley",
    fandom: "Good Omens",
    works: 59647,
    image: ineffable,
    type: "slash",
  },
  {
    id: "stucky",
    name: "Bucky Barnes/Steve Rogers",
    fandom: "Marvel Cinematic Universe",
    works: 58522,
    image: stucky,
    type: "slash",
  },
  {
    id: "wolfstar",
    name: "Sirius Black/Remus Lupin",
    fandom: "Harry Potter",
    works: 50356,
    image: wolfstar,
    type: "slash",
  },
  {
    id: "bakudeku",
    name: "Bakugou Katsuki/Midoriya Izuku",
    fandom: "My Hero Academia",
    works: 43102,
    image: bakudeku,
    type: "slash",
  },
];

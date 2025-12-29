export interface Attraction {
    id: string;
    name: string;
    scientificName?: string;
    type: string;
    category: 'Mammal' | 'Bird' | 'Reptile' | 'Plant' | 'Amenity' | 'Restroom' | 'Food' | 'FirstAid' | 'Exit' | 'SelfiePoint';
    threatLevel?: 'Endangered' | 'Vulnerable' | 'Least Concern';
    isFeatured: boolean;
    mapPosition: { x: number; y: number };
    image?: any;
    description?: string;
    funFact?: string;
}

export const attractions: Attraction[] = [
    // Animals & Plants
    {
        id: '1',
        name: 'Panther',
        scientificName: 'Panthera pardus',
        type: 'Carnivore',
        category: 'Mammal',
        threatLevel: 'Vulnerable',
        isFeatured: false,
        mapPosition: { x: 45, y: 30 },
        description: 'The panther is a powerful big cat, known for its stealth and strength.',
        funFact: 'Panthers are actually leopards or jaguars that have a condition called melanism.'
    },
    {
        id: '2',
        name: 'Royal Bengal Tiger',
        scientificName: 'Panthera tigris tigris',
        type: 'Carnivore',
        category: 'Mammal',
        threatLevel: 'Endangered',
        isFeatured: false,
        mapPosition: { x: 60, y: 40 },
        description: 'The Royal Bengal Tiger is the national animal of India.',
        funFact: 'No two tigers have the same stripe pattern.'
    },
    {
        id: '3',
        name: 'Indian Rhinoceros',
        scientificName: 'Rhinoceros unicornis',
        type: 'Herbivore',
        category: 'Mammal',
        threatLevel: 'Vulnerable',
        isFeatured: false,
        mapPosition: { x: 20, y: 65 },
        description: 'The Indian Rhinoceros is known for its single black horn.',
        funFact: 'Rhinos can run up to 30 miles per hour!'
    },
    {
        id: '4',
        name: 'Spotted Deer',
        scientificName: 'Axis axis',
        type: 'Herbivore',
        category: 'Mammal',
        threatLevel: 'Least Concern',
        isFeatured: true,
        mapPosition: { x: 75, y: 25 },
        description: 'The Chital or Spotted Deer is a common deer species in Indian forests.',
        funFact: 'They shed their antlers every year.'
    },
    {
        id: '5',
        name: 'Asian Elephant',
        scientificName: 'Elephas maximus',
        type: 'Herbivore',
        category: 'Mammal',
        threatLevel: 'Endangered',
        isFeatured: false,
        mapPosition: { x: 30, y: 50 },
        description: 'The largest living land animal in Asia.',
        funFact: 'Elephants communicate using low-frequency sounds.'
    },
    {
        id: '6',
        name: 'Peacock',
        scientificName: 'Pavo cristatus',
        type: 'Omnivore',
        category: 'Bird',
        threatLevel: 'Least Concern',
        isFeatured: false,
        mapPosition: { x: 55, y: 15 },
        description: 'The Indian Peafowl is known for the male\'s magnificent tail feathers.',
        funFact: 'A group of peafowl is called a "party".'
    },
    {
        id: '7',
        name: 'Gharial',
        scientificName: 'Gavialis gangeticus',
        type: 'Carnivore',
        category: 'Reptile',
        threatLevel: 'Endangered',
        isFeatured: false,
        mapPosition: { x: 80, y: 70 },
        description: 'A fish-eating crocodile native to the northern part of the Indian subcontinent.',
        funFact: 'The bulge at the snout is called a "ghara" (pot).'
    },
    {
        id: '8',
        name: 'Botanical Garden',
        type: 'Flora',
        category: 'Plant',
        isFeatured: false,
        mapPosition: { x: 15, y: 20 },
        description: 'A collection of wide range of exotic and rare plants.',
        funFact: 'Some trees here are over 100 years old.'
    },
    {
        id: '9',
        name: 'Snake House',
        type: 'Reptile House',
        category: 'Reptile',
        isFeatured: false,
        mapPosition: { x: 85, y: 55 },
        description: 'Home to various species of snakes found in the region.',
        funFact: 'Snakes smell with their tongues!'
    },
    // Amenities
    {
        id: '10',
        name: 'Main Restroom',
        type: 'Service',
        category: 'Restroom',
        isFeatured: false,
        mapPosition: { x: 50, y: 50 },
        description: 'Clean and accessible restrooms.'
    },
    {
        id: '11',
        name: 'Zoo Cafeteria',
        type: 'Service',
        category: 'Food',
        isFeatured: false,
        mapPosition: { x: 40, y: 45 },
        description: 'Snacks, drinks, and meals available.'
    },
    {
        id: '12',
        name: 'First Aid Center',
        type: 'Service',
        category: 'FirstAid',
        isFeatured: false,
        mapPosition: { x: 52, y: 55 },
        description: 'Medical assistance for emergencies.'
    },
    {
        id: '13',
        name: 'Gate 1 (Exit)',
        type: 'Exit',
        category: 'Exit',
        isFeatured: false,
        mapPosition: { x: 5, y: 90 },
        description: 'Main exit gate.'
    },
    {
        id: 'selfie-point-1',
        name: 'I LOVE PATNA - Selfie Point',
        type: 'Attraction',
        category: 'SelfiePoint',
        isFeatured: true,
        mapPosition: { x: 50, y: 85 },
        description: 'Signature selfie spot with illuminated letters near the main entrance.'
    }
];

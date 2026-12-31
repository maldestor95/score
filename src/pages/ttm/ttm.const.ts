export const CATEGORIES = [
    'plaisir',
    'mature',
    'improbable',
    'scolaire',
    'challenge',
    '---',
] as const;

// 2. Générer automatiquement le type à partir du tableau
export type categorie = (typeof CATEGORIES)[number];

// export type categorie = 'plaisir' | 'mature' | 'improbable' | 'scolaire' | 'plaisir' | 'challenge' | '---';
export type trackPositionsType = 
    { categorie: categorie, left: number, top: number }
        
const trackPositions: trackPositionsType[] = [
    { categorie: "plaisir", left: 22.1, top: 88.9 },
    { categorie: "mature", left: 30.2, top: 88.9 },
    { categorie: "improbable", left: 38.1, top: 88.9 },
    { categorie: "scolaire", left: 46.5, top: 88.9 },
    { categorie: "plaisir", left: 54.8, top: 88.7 },
    { categorie: "challenge", left: 62.8, top: 88.4 },
    { categorie: "mature", left: 70.6, top: 88.2 },
    { categorie: "improbable", left: 78.1, top: 88.0 },
    { categorie: "scolaire", left: 85.2, top: 81.8 },
    { categorie: "plaisir", left: 88.9, top: 76 },
    { categorie: "mature", left: 88.9, top: 66.3 },
    { categorie: "improbable", left: 90.3, top: 56.4 },
    { categorie: "scolaire", left: 84, top: 50 },
    { categorie: "challenge", left: 77.3, top: 50.8 },
    { categorie: "mature", left: 70.2, top: 53.6 },
    { categorie: "improbable", left: 63, top: 55.2 },
    { categorie: "plaisir", left: 57, top: 57.9 },
    { categorie: "scolaire", left: 47, top: 60.0 },
    { categorie: "mature", left: 40, top: 62.2 },
    { categorie: "challenge", left: 31, top: 64.7 },
    { categorie: "improbable", left: 24, top: 67.1 },
    { categorie: "scolaire", left: 16, top: 65 },
    { categorie: "plaisir", left: 11, top: 60 },
    { categorie: "mature", left: 9.8, top: 48 },
    { categorie: "improbable", left: 13, top: 38 },
    { categorie: "plaisir", left: 21, top: 33.0 },
    { categorie: "mature", left: 29, top: 30.6 },
    { categorie: "improbable", left: 37, top: 30.6 },
    { categorie: "scolaire", left: 46, top: 30.6 },
    { categorie: "plaisir", left: 53, top: 30.6 },
    { categorie: "challenge", left: 62, top: 30.6 },
    { categorie: "plaisir", left: 69, top: 30.6 },
    { categorie: "challenge", left: 86.0, top: 27.0 },
] as const;


const startPositions: trackPositionsType[] = [
    { categorie: "plaisir", left: 5.0, top: 92 },
    { categorie: "plaisir", left: 10.0, top: 89 },
    { categorie: "plaisir", left: 10.0, top: 86 },
    { categorie: "plaisir", left: 10.0, top: 92 },
    { categorie: "plaisir", left: 10.0, top: 90 },
    { categorie: "plaisir", left: 12.0, top: 87 },
] as const;

export default { trackPositions,startPositions, CATEGORIES };
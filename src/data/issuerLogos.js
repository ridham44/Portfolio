import ibm from '../assets/issuers/ibm.svg';
import postman from '../assets/issuers/postman.svg';
import aws from '../assets/issuers/aws.svg';
import microsoft from '../assets/issuers/microsoft.svg';
import johnsHopkins from '../assets/issuers/johns-hopkins.webp';
import michigan from '../assets/issuers/michigan.webp';
import penn from '../assets/issuers/penn.svg';
import learnQuest from '../assets/issuers/learnquest.webp';
import yale from '../assets/issuers/yale.webp';

// Logos with more than one tone: these turn grey at rest, where the others turn solid black.
export const tonalIssuers = new Set(['University of Pennsylvania', 'Learn Quest']);

// Keyed by the issuer names used in certificate.js.
export const issuerLogos = {
    IBM: ibm,
    Postman: postman,
    AWS: aws,
    Microsoft: microsoft,
    'Johns Hopkins University': johnsHopkins,
    'University of Michigan': michigan,
    'University of Pennsylvania': penn,
    'Learn Quest': learnQuest,
    'Yale University': yale,
};

import { certificateList } from './certificateList';

const pdfs = import.meta.glob('./Certifacte/*.pdf', { eager: true, query: '?url', import: 'default' });

export const certificates = certificateList.map(({ name, issuer, file }) => ({ name, issuer, link: pdfs[`./Certifacte/${file}.pdf`] }));

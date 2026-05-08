import type { ContactsConfig } from '@types/contact.types';

// Bundled contacts config — loaded at build time by NGO admin
const bundledContacts: ContactsConfig = require('../../config/contacts.json');

export const loadContacts = async (): Promise<ContactsConfig> => {
  // Future: check remote URL first, fall back to bundled
  // const remote = await fetchRemoteContacts(); // Phase 2
  return bundledContacts;
};

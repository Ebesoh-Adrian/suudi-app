import { create } from 'zustand';
import type { ContactsConfig, TrustedContact } from '@types/contact.types';
import { loadContacts } from '@utils/contactsLoader';
import { secureGet, secureSet } from '@utils/secureStorage';

const HIDDEN_KEY  = 'suudi_hidden_contacts';
const CUSTOM_KEY  = 'suudi_custom_contacts';

interface EmergencyState {
  contacts:       ContactsConfig | null;
  hiddenIds:      string[];
  customContacts: TrustedContact[];
  isHydrated:     boolean;
  hydrateEmergency: () => Promise<void>;
  hideContact:      (id: string)     => Promise<void>;
  showContact:      (id: string)     => Promise<void>;
  addCustomContact: (c: TrustedContact) => Promise<void>;
  removeCustomContact: (id: string)  => Promise<void>;
}

export const useEmergencyStore = create<EmergencyState>((set, get) => ({
  contacts:       null,
  hiddenIds:      [],
  customContacts: [],
  isHydrated:     false,

  hydrateEmergency: async () => {
    const contacts = await loadContacts();
    const hiddenRaw  = await secureGet(HIDDEN_KEY);
    const customRaw  = await secureGet(CUSTOM_KEY);
    set({
      contacts,
      hiddenIds:      hiddenRaw  ? JSON.parse(hiddenRaw)  : [],
      customContacts: customRaw  ? JSON.parse(customRaw)  : [],
      isHydrated: true,
    });
  },

  hideContact: async (id) => {
    const updated = [...get().hiddenIds, id];
    await secureSet(HIDDEN_KEY, JSON.stringify(updated));
    set({ hiddenIds: updated });
  },

  showContact: async (id) => {
    const updated = get().hiddenIds.filter((h) => h !== id);
    await secureSet(HIDDEN_KEY, JSON.stringify(updated));
    set({ hiddenIds: updated });
  },

  addCustomContact: async (contact) => {
    const updated = [...get().customContacts, contact];
    await secureSet(CUSTOM_KEY, JSON.stringify(updated));
    set({ customContacts: updated });
  },

  removeCustomContact: async (id) => {
    const updated = get().customContacts.filter((c) => c.id !== id);
    await secureSet(CUSTOM_KEY, JSON.stringify(updated));
    set({ customContacts: updated });
  },
}));

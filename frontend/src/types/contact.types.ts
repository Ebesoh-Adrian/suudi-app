export interface PoliceContact  { name: string; zone: string; phone: string; }
export interface Hotline        { name: string; description: string; phone: string; }
export interface NGOContact     { name: string; zone: string; phone: string; audioInfo: string; }
export interface TrustedContact { id: string; name: string; role: string; zone: string; phone: string; hidden?: boolean; isUserAdded?: boolean; }

export interface ContactsConfig {
  police:          PoliceContact[];
  hotlines:        Hotline[];
  ngos:            NGOContact[];
  trustedContacts: TrustedContact[];
}

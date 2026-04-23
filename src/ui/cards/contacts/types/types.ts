export interface Contact {
  icon: React.ReactNode;
  title: string;
  connection: string;
  text1: string;
  text: string;
  btntext: string;
  href: string;
}

export interface ContactCardProps {
  contacts: Contact[];
}

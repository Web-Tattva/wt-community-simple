export type SectionTone = "default" | "surface";

export type SectionBaseProps = {
  tone?: SectionTone;
  id: string;
};

export type ViewAllLink = {
  label: string;
  href: string;
};

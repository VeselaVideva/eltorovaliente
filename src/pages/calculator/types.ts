import type { Parent } from "./genetics";

export type ParentFormProps = {
  title: string;
  value: Parent;
  onChange: (parent: Parent) => void;
};

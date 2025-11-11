import { ColorValue } from "react-native";

export type TypeTodo = {
  id: string,
  title: string,
  status: boolean,
  createdAt: Date,
  updatedAt?: Date | undefined,
};

export type TodoItemProps = {
  item: TypeTodo,
  onEditOn: () => void,
  onToggle: (id: string) => void,
  onEdit: (id: string, title: string) => void,
  onDelete: (id: string) => void,
};

export type TBDHStackProps = {
  pv?: number | undefined,
  ph?: number | undefined,
  pt?: number | undefined,
  pb?: number | undefined,
  gap?: number,
  flex?: number | undefined,
  children: any,
  alignItems?: "flex-start" | "center" | "flex-end" | "stretch" | "baseline",
  justifyContent?: "flex-start" | "center" | "flex-end" | "space-between" | "space-around" | "space-evenly",
};

export type TBDIconProps = {
  name: any,
  color?: ColorValue,
  disabled?: boolean,
  size?: number,
  onPress?: () => void,
};
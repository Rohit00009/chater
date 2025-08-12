import { on } from "events";

interface PropType {
  placeholder: string;
  size?: "primary" | "secondary";
}
export function TextInput({ placeholder, size }: PropType) {
  return (
    <input
      placeholder={placeholder}
      style={{
        padding: size === "primary" ? 20 : 10,
        margin: size === "primary" ? 15 : 10,
        borderColor: "black",
        borderWidth: 1,
      }}
    />
  );
}

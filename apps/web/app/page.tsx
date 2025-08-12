"use client";
import { TextInput } from "@repo/ui/text-input";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        justifyItems: "center",
        background: "black",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <TextInput
          size="primary"
          placeholder="room Id"
        />
        <button
          onClick={() => {
            router.push("/chat/123");
          }}
        >
          Join room
        </button>
      </div>
    </div>
  );
}

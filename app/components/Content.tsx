import { Stack } from "@mui/material";
import Timer from "./Timer";
// import Todo from "./Todo/Todo";
import Tasks from "./Tasks/Tasks";

export default function Content() {
  return (
    <>
      <h2 style={{ padding: "0 10px" }}>Hooks</h2>
      <Stack spacing={2}>
        <Timer />

        <Tasks />
      </Stack>
    </>
  );
}

import { Stack } from "@mui/material";
import Stopwatch from "./Stopwatch/Stopwatch";
import Tasks from "./Tasks/Tasks";

export default function Content() {
  return (
    <>
      <h2 style={{ padding: "0 10px" }}>Hooks</h2>
      <Stack spacing={2}>
        <Stopwatch />

        <Tasks />
      </Stack>
    </>
  );
}

import { Button, Grid } from "@mui/material";
import { useState } from "react";

// let nextId = 2;

export default function AddTask({
  tasks,
  setTasks,
  sortTasks,
  sortOrder,
  bin,
  setBin,
  isBin,
  setIsBin,
}) {
  const [text, setText] = useState("");

  // function changeText(e) {
  //   setText(e.target.value);
  // }

  function addTask() {
    // setTasks([{ id: nextId++, text: text, isDone: false }, ...tasks]);
    setTasks([
      {
        id: Date.now(),
        text: text,
        isDone: false,
        date: new Date().toLocaleString(),
      },
      ...tasks,
    ]);
    setText("");
  }

  function deleteCompleted() {
    // if (!isBin) {
    setTasks(
      tasks.filter((t) => {
        return !t.isDone;
      }),
    );
    // } else {
    const deletedTasks = tasks.filter((t) => {
      // console.log(t.isDone ? t : "");
      return t.isDone;
    });

    setBin([
      // {
      //   id: deletedTask.id,
      //   text: deletedTask.text,
      //   isDone: deletedTask.isDone,
      // },
      ...deletedTasks,
      ...bin,
    ]);
    // }
  }

  return (
    <Grid
      container
      size={12}
      direction={"row"}
      spacing={2}
      alignItems={"center"}
      style={{ backgroundColor: "#696969", padding: "10px" }}
    >
      <Grid size={4}>
        <input
          style={{
            backgroundColor: "#363636",
            border: "1px solid #1d1d1d",
            borderRadius: "5px",
            outlineColor: "#1d1d1d",
            padding: "10px",
            width: "100%",
          }}
          type="text"
          value={text}
          placeholder="Type new task here"
          onChange={(e) => {
            // changeText(e);
            setText(e.target.value);
          }}
        />
      </Grid>
      <Grid container spacing={2} size={8}>
        <Grid container>
          <Button
            disabled={isBin}
            variant="contained"
            onClick={() => {
              if (isBin === false) {
                addTask();
              }
            }}
          >
            Add
          </Button>
          <Button
            disabled={isBin}
            variant="contained"
            onClick={() => {
              deleteCompleted();
            }}
          >
            Delete completed
          </Button>
        </Grid>
        <Grid container>
          <Button
            disabled={isBin}
            variant="contained"
            onClick={() => {
              setTasks(
                tasks.map((t) => {
                  if (t.isDone === false) {
                    return { ...t, isDone: true };
                  } else {
                    return t;
                  }
                }),
              );
            }}
          >
            Mark all
          </Button>
          <Button
            disabled={isBin}
            variant="contained"
            onClick={() => {
              setTasks(
                tasks.map((t) =>
                  t.isDone === true ? { ...t, isDone: false } : t,
                ),
              );
            }}
          >
            Unmark all
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              sortTasks(!isBin ? tasks : bin);
            }}
          >
            Sort {sortOrder === "asc" ? "asc" : "desc"}
          </Button>
        </Grid>
        <Grid>
          <Button
            variant="contained"
            onClick={() => {
              // console.log("bin " + bin);
              setIsBin(isBin ? false : true);
            }}
          >
            {!isBin ? "Bin" : "Exit bin"}
          </Button>
        </Grid>
      </Grid>
    </Grid>
  );
}

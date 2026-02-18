"use client";

import { Delete } from "@mui/icons-material";
import { Grid } from "@mui/material";
// import { Button, Grid } from "@mui/material";
import { useContext, useState } from "react";

import Btn from "./Btn";
import { ThemeContext } from "@/app/ThemeContext";

export default function Task({
  task,
  tasks,
  setTasks,
  toggleTask,
  bin,
  setBin,
  isBin,
}) {
  const [selfText, setSelfText] = useState(task.text);
  const [isEditable, setIsEditable] = useState(false);

  const theme = useContext(ThemeContext);

  function editTask() {
    if (isEditable) {
      setTasks(
        tasks.map((t) => {
          if (t.id === task.id) {
            return {
              ...t,
              id: Date.now(),
              text: selfText,
              date: new Date().toLocaleString(),
            };
          } else {
            return t;
          }
        }),
      );
    }
    setIsEditable((prev) => !prev);
  }

  return (
    <li style={{ padding: "5px 10px" }}>
      <Grid container spacing={2} size={12} direction={"row"}>
        <Grid size={6}>
          {!isEditable ? (
            <label
              style={{
                display: "block",
                border: "1px solid #1d1d1d",
                borderRadius: "5px",
                width: "100%",
                height: "100%",
                padding: "5px",
                overflow: "hidden",
                opacity: task.isDone ? ".5" : "1",
              }}
            >
              <Grid
                container
                size={12}
                direction={"row"}
                wrap="nowrap"
                alignItems={"center"}
              >
                <Grid direction={"row"}>
                  <input
                    key={task.isDone ? "checked" : "unchecked"}
                    id={task.id}
                    type="checkbox"
                    checked={task.isDone}
                    onChange={() => toggleTask(task.id)}
                    style={{
                      display: "block",
                      margin: "0 10px",
                    }}
                  />
                </Grid>
                <Grid>
                  <div>{task.date}</div>
                  <div>
                    <b>{selfText}</b>
                  </div>
                </Grid>
              </Grid>
            </label>
          ) : (
            <input
              id={task.id}
              type="text"
              value={selfText}
              autoFocus={isEditable}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  editTask();
                }
              }}
              onChange={(e) => {
                setSelfText(e.target.value);
                setTasks(
                  tasks.map((t) => {
                    if (t.id === +e.target.id) {
                      return { ...t, text: e.target.value };
                    } else {
                      return t;
                    }
                  }),
                );
              }}
              style={{
                width: "100%",
                backgroundColor: theme === "dark" ? "#363636" : "#ffffff",
                outlineColor: "#1d1d1d",
                padding: "5px",
              }}
            />
          )}
        </Grid>
        <Grid container direction={"row"} size={6} spacing={2}>
          <Grid>
            <Btn
              // disabled={false}
              onClick={() => {
                if (!isBin) {
                  setTasks(tasks.filter((t) => t.id !== task.id));
                  setBin([
                    {
                      id: task.id,
                      text: task.text,
                      isDone: task.isDone,
                      date: task.date,
                    },
                    ...bin,
                  ]);
                } else {
                  setBin(bin.filter((t) => t.id !== task.id));
                }
              }}
              variant="contained"
            >
              <Delete />
            </Btn>
            {/* <Button
              sx={{
                borderColor: "#f3f2f2",
                backgroundColor: "#1d1d1d",
                transition: "0.3s",
                ":hover": {
                  color: "#9c1a1a",
                },
              }}
              variant="contained"
              onClick={() => {
                if (!isBin) {
                  setTasks(tasks.filter((t) => t.id !== task.id));
                  setBin([
                    ...bin,
                    {
                      id: task.id,
                      text: task.text,
                      isDone: task.isDone,
                      date: task.date,
                    },
                  ]);
                } else {
                  setBin(bin.filter((t) => t.id !== task.id));
                }
              }}
            >
              <Delete />
            </Button> */}
          </Grid>
          <Grid>
            <Btn
              disabled={isBin}
              // sx={{
              //   color: "#f3f2f2",
              //   backgroundColor: "#1d1d1d",
              //   transition: "0.3s",

              //   ":hover": {
              //     color: "#9c1a1a",
              //   },
              // }}
              variant="contained"
              onClick={() => {
                editTask();
              }}
            >
              {isEditable ? "Save" : "Edit"}
            </Btn>
            {/* <Button
              disabled={isBin}
              sx={{
                color: "#f3f2f2",
                backgroundColor: "#1d1d1d",
                transition: "0.3s",

                ":hover": {
                  color: "#9c1a1a",
                },
              }}
              variant="contained"
              onClick={() => {
                editTask();
              }}
            >
              {isEditable ? "Save" : "Edit"}
            </Button> */}
          </Grid>
        </Grid>
      </Grid>
    </li>
  );
}

// export default function Task({ tasks, setTasks, id, text, isDone }) {
//   const [selfText, setSelfText] = useState(text);
//   const [isEditable, setIsEditable] = useState(false);

//   function editTask() {
//     setIsEditable((prev) => !prev);
//   }

//   return (
//     <li key={id} style={{ padding: "5px" }}>
//       <Grid container spacing={2} direction={"row"}>
//         <Grid size={6}>
//           {!isEditable ? (
//             <label
//               style={{
//                 display: "block",
//                 width: "100%",
//                 height: "100%",
//                 padding: "5px",
//                 overflow: "hidden",
//               }}
//             >
//               <input
//                 id={id}
//                 type="checkbox"
//                 checked={isDone ? true : false}
//                 onChange={(e) => {
//                   setTasks(
//                     tasks.map((task) => {
//                       if (task.id === +e.target.id) {
//                         task.isDone = !isDone;
//                       }
//                       return task;
//                     }),
//                   );
//                 }}
//                 style={{ margin: "0 10px" }}
//               />
//               id: {id}, text: <b>{selfText}</b>
//             </label>
//           ) : (
//             <input
//               type="text"
//               value={selfText}
//               onChange={(e) => {
//                 console.log("work");
//                 setSelfText(e.target.value);
//               }}
//               style={{ width: "100%", backgroundColor: "#fff", padding: "5px" }}
//             />
//           )}
//         </Grid>
//         <Grid container direction={"row"} size={6} spacing={2}>
//           <Grid>
//             <Button
//               variant="outlined"
//               onClick={() => {
//                 setTasks(tasks.filter((task) => task.id !== id));
//               }}
//             >
//               Delete
//             </Button>
//           </Grid>
//           <Grid>
//             <Button
//               variant="outlined"
//               onClick={() => {
//                 editTask();
//               }}
//             >
//               {isEditable ? "Save" : "Edit"}
//             </Button>
//           </Grid>
//         </Grid>
//       </Grid>
//     </li>
//   );
// }

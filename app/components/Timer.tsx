"use client";

import { Button, Grid } from "@mui/material";
import { useEffect, useRef, useState } from "react";

export default function Timer() {
  // const [time, setTime] = useState(new Date());
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const timerRef = useRef(0);

  async function stopTimer(timerId: number) {
    clearInterval(timerId);
    await setIsRunning(false);
    return;
  }

  // function disableBtn() {

  // }

  useEffect(() => {
    if (isRunning && time < 3) {
      timerRef.current = +setInterval(() => {
        // setTime(new Date());
        setTime(time + 1);
      }, 1000);
    } else {
      if (time === 3) {
        stopTimer(timerRef.current);
        setIsDisabled(true);
        console.log("else effect");
      }

      // clearInterval(timerRef.current);
    }

    return () => {
      clearInterval(timerRef.current);
      // stopTimer(timerRef.current);
    };
  }, [isRunning, time]);

  return (
    <div>
      <div style={{ padding: "10px" }}>Timer: {time.toFixed(0)}</div>
      {/* <div>{time.toLocaleTimeString()}</div> */}
      <Grid container padding={"10px"} spacing={2}>
        <Button
          disabled={isDisabled}
          onClick={() => {
            setIsRunning(!isRunning);
          }}
          sx={
            !isRunning
              ? {
                  width: "100px",
                  color: "#ffffff",
                  // bgcolor: "#2f00ff",
                  borderRadius: "5px",
                  padding: "15px",
                }
              : {
                  width: "100px",
                  color: "#ffffff",
                  bgcolor: "#940000",
                  borderRadius: "5px",
                  padding: "15px",
                }
          }
          variant="contained"
        >
          {isRunning ? "Stop" : "Run"}
        </Button>
        <Button
          onClick={() => {
            setTime(0);
            stopTimer(timerRef.current);
            setIsDisabled(false);
          }}
          sx={
            // !isRunning
            {
              width: "100px",
              // color: "#2f00ff",
              // bgcolor: "#2f00ff",
              borderRadius: "5px",
              padding: "15px",
            }
            // : {
            //     width: "100px",
            //     color: "#ffffff",
            //     bgcolor: "#940000",
            //     borderRadius: "5px",
            //     padding: "15px",
            //   }
          }
          variant="contained"
        >
          Reset
        </Button>
      </Grid>
    </div>
  );
}

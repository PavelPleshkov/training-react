import { Grid, Icon } from "@mui/material";

export default function Header() {
  return (
    <header>
      <h1 className="header">
        <Grid
          container
          spacing={2}
          direction={"row"}
          alignItems={"center"}
          padding={"10px"}
        >
          <Icon>star</Icon>
          <div>React app</div>
        </Grid>
      </h1>
    </header>
  );
}

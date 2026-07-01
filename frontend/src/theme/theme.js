import { createTheme } from "@mui/material/styles";

// A soft, feminine palette: blush pink, lavender, cream, with rounded,
// gentle shapes throughout the app.
const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#e8a0bf", // blush pink
      dark: "#d17ea3",
      light: "#f4c9dc",
      contrastText: "#5a2a40",
    },
    secondary: {
      main: "#b9a0e8", // soft lavender
      dark: "#9a7ed1",
      light: "#dccdf5",
      contrastText: "#3a2a5a",
    },
    success: {
      main: "#7fc9a0", // sage green for "completed"
    },
    background: {
      default: "#fdf3f7",
      paper: "#ffffff",
    },
    text: {
      primary: "#4a3142",
      secondary: "#8a6b7a",
    },
  },
  shape: {
    borderRadius: 18,
  },
  typography: {
    fontFamily: "'Quicksand', 'Poppins', sans-serif",
    h1: { fontFamily: "'Poppins', sans-serif", fontWeight: 700 },
    h4: { fontFamily: "'Poppins', sans-serif", fontWeight: 700 },
    h6: { fontFamily: "'Poppins', sans-serif", fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          boxShadow: "0 6px 20px rgba(232, 160, 191, 0.18)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingLeft: 20,
          paddingRight: 20,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 600,
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: "outlined",
      },
    },
  },
});

export default theme;

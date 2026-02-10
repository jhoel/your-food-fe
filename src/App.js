import React, { useState } from "react";
import logo from "./logo.svg";
import WeeklyList from "./components/WeeklyList";
import Login from "./components/Login";
import "./App.css";
import { closestCorners, DndContext } from "@dnd-kit/core";
import { useDroppable } from "@dnd-kit/core";
import {
  useDraggable,
  useSensors,
  useSensor,
  TouchSensor,
  MouseSensor,
} from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import FavoritesList from "./components/FavoritesList";
import {
  Typography,
  createTheme,
  ThemeProvider,
  Grid2,
  Container,
} from "@mui/material";

const theme = createTheme({
  palette: {
    primary: {
      main: "#006D6F",
    },
    yellow: {
      main: "#FFD088",
      light: "#FFD088",
      dark: "#FFD088",
      darker: "#FFD088",
      contrastText: '#fff',
    },
    blue: {
      main: "#9CC2F9",
      light: "#9CC2F9",
      dark: "#9CC2F9",
      contrastText: '#fff',

    },
    purple: {
      main: "#A7A2F9",
      light: "#A7A2F9",
      dark: "#A7A2F9",
      contrastText: '#fff',

    },
  },

  typography: {
    fontFamily: "'kumbh sans', sans-serif",
    // space between letters

    h2: {
      fontSize: "20px", // default size
      fontWeight: 400,
      textAlign: "left",
      letterSpacing: "-0.01em",
    },
    h3: {
      fontSize: "16px",
      letterSpacing: "-0.01em",
      textAlign: "left",
    },
    body1: {
      fontSize: "14px",
      letterSpacing: "-0.01em",
    },
    body2: {
      fontSize: "10px",
      letterSpacing: "-0.01em",

      // letterSpacing: "-0.0em",
    },
  },
});

function Droppable(props) {
  const { isOver, active, setNodeRef } = useDroppable({
    id: props.id,
  });
  const style = {
    opacity: isOver ? 1 : 1,
    // border: "1px solid",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: 82.6,
    height: 61,
    backgroundColor: isOver ? "#f1f1f1" : "#f7f7f7",
    borderRadius: 10,
    // border: "1px solid #6D6F83",
    backgroundImage: `url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' rx='10' ry='10' stroke='%23006D6F83' stroke-width='2' stroke-dasharray='8' stroke-dashoffset='8' stroke-linecap='square'/%3e%3c/svg%3e")`,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={() => console.log("droppable")}
    >
      {props.children}
    </div>
  );
}

function Draggable({ id, once, name }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: id,
    });
  // console.log('draggable')
  // console.log(onc)
  const style = {
    // Outputs `translate3d(x, y, 0)`
    // opacity: isDragging ? 1 : 0.9,
    opacity: name ? 1 : 0,
    transform: CSS.Translate.toString(transform),
    color: "black",
    backgroundColor: name ? "#FFF4E4" : "#F7F7F7",
    width: 82.7,
    height: 62.2,
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  return (
    // <button ref={setNodeRef} style={style} {...listeners} {...attributes}>
    //   {props.children}
    // </button>
    <Box
      onClick={once}
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      // onClick={props.onc}
    >
      {/* intento */}
      {/* {JSON.stringify(props.onc)} */}
      {/* {onc} */}
      <Typography variant="body1">{name}</Typography>
    </Box>
  );
}

function MyFunction(props) {
  return <Button onClick={props.onc}>hola</Button>;
}

function getCurrentWeekRange(date = new Date()) {
  const now = new Date(date);

  // 0 = domingo, 1 = lunes, ..., 6 = sábado
  const day = now.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;

  const start = new Date(now);
  start.setDate(now.getDate() + diffToMonday);
  start.setHours(0, 0, 0, 0);

  const end = new Date(start);
  end.setDate(start.getDate() + 6);
  end.setHours(23, 59, 59, 999);

  return { start, end };
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [listVisible, setListVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [currentWeek, setCurrentWeek] = useState(null);
  const [startingWeek, setStartingWeek] = useState(null);
  // create a list of 21 empty strings
  const [containers, setContainers] = useState(
    Array.from({ length: 21 }, () => "")
  );
  const [parent, setParent] = useState(null);

  // Sensors must be defined before any conditional returns
  const mouseSensor = useSensor(MouseSensor, {
    // Define activation constraint
    activationConstraint: {
      delay: 200,
      tolerance: 200,
    },
  });

  const touchSensor = useSensor(TouchSensor, {
    // Press delay of 250ms, with tolerance of 5px of movement
    activationConstraint: {
      delay: 100,
      tolerance: 200,
    },
  });

  const sensors = useSensors(mouseSensor, touchSensor);

  const getMenuData = async () => {
    const host_backend_url = "https://fjeyfcx70d.execute-api.us-east-1.amazonaws.com/dev"
    const host_backend_local_url = "http://127.0.0.1:8010"
    const res = await fetch(host_backend_local_url + "/api/v1/weekly-menu", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem('token')}`,
      },
    });

    if (res.status === 401) {
      console.log("Unauthorized, logging out");
      handleLogout();
      return;
    }

    const data = await res.json();
    const menu = data.menu;

    // convert menu to array of arrays
    const result = Object.values(menu);
    // flat results and fill empty containers
    let flatResults = result.flat();
    let newContainers = Array.from({ length: 21 }, (_, index) => {
      return flatResults[index] || "";
    });
    setContainers(newContainers);
  }


  const handleLogin = (credentials) => {
    console.log('Login successful:', credentials);
    setIsAuthenticated(true);
    
    // Store auth state in localStorage
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('token', credentials.token);
    getMenuData();
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('token');
  };

  // Check for existing auth state on mount
  React.useEffect(() => {
    const storedAuth = localStorage.getItem('isAuthenticated');
    
    if (storedAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  // add useefect

  React.useEffect(() => {
    // Fetch data from backend or perform other side effects here
    console.log("App mounted");
    const { start: startDate, end: endDate} = getCurrentWeekRange();

    console.log("Start Date:", startDate);

    const isoStart = startDate.toISOString().split("T")[0];
    const isoEnd = endDate.toISOString().split("T")[0];
    setCurrentWeek({ start: startDate, end: endDate });


    console.log("ISO Start Date:", isoStart);
    console.log("ISO End Date:", isoEnd);

    const fetchMenuData = async () => {
      const host_backend_url = "https://fjeyfcx70d.execute-api.us-east-1.amazonaws.com/dev"
      const host_backend_local_url = "http://127.0.0.1:8010"

      const res = await fetch(host_backend_local_url + "/api/v1/weekly-menu", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (res.status === 401) {
        console.log("Unauthorized, logging out");
        handleLogout();
        return;
      }

      const data = await res.json();
      const menu = data.menu;

      // convert menu to array of arrays
      const result = Object.values(menu);
      // flat results and fill empty containers
      let flatResults = result.flat();
      let newContainers = Array.from({ length: 21 }, (_, index) => {
        return flatResults[index] || "";
      });
      // Normalize week_starting to a date-only string (YYYY-MM-DD)
      const weekStartingRaw = data.week_starting;
      let weekStartingDateOnly = null;
      if (weekStartingRaw) {
        try {
          // Create a Date and extract the ISO date portion
          weekStartingDateOnly = new Date(weekStartingRaw).toISOString().split("T")[0];
        } catch (err) {
          console.error("Invalid week_starting from backend:", weekStartingRaw, err);
          weekStartingDateOnly = null;
        }
      }
      setStartingWeek(weekStartingDateOnly);

      setContainers(newContainers);
    };
    
    fetchMenuData();
  }, []);

  const updateApiMenu = async (item, idx) => {
    const host_backend_url = "https://fjeyfcx70d.execute-api.us-east-1.amazonaws.com/dev"
    const host_backend_local_url = "http://127.0.0.1:8010"
    
    // if (!item || !startingWeek) {
    //   return;
    // }``
    
    // calculate indexDay and targetDay
    let indexDay = Math.floor(idx / 3); // 0 for Mon, 1 for Tue, ..., 6 for Sun
    const targetDate = new Date(startingWeek)
    targetDate.setDate(targetDate.getDate() + indexDay);
    const targetDay = targetDate.toISOString().split("T")[0];
    const res = await fetch(host_backend_local_url + "/api/v1/slots", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify({ 
        date: targetDay,
        meal: (idx % 3) + 1, // meal is 1 for breakfast, 2 for lunch, 3 for dinner
        dish_name: item,
      })
    })

    const data = await res.json();
    console.log("Response from backend:", data);
  }

  const toggleDrawer = async (isListVisible, item, idx) => {
    console.log("toggle drawer", item);
    console.log('list visible?', isListVisible);
    if (isListVisible === true) {
      setSelectedItem(idx);
    }

    console.log("item in toggleDrawer", item);
    if (item !== null && item !== undefined) {
      const newContainer = [...containers];

      newContainer[idx] = item;

      // call api to update menu in backend
      updateApiMenu(item, idx);

      setContainers(newContainer);
      // setSelectedItem(item);
    }
    setListVisible(isListVisible);
  };
  // let containers = ["A", "B", "C"];
  <Box>s</Box>;

  const draggableMarkup = (
    <Draggable
      id="draggable"
      name={selectedItem}
      once={() => toggleDrawer(true)}
    >
      {/* <Button onClick={toggleDrawer(true)}>hola</Button> */}
    </Draggable>
  );

  function handleDragEnd(event) {
    console.log("handleDragEnd");
    console.log(event);
    const { active, over } = event;

    // If the item is dropped over a container, set it as the parent
    // otherwise reset the parent to `null`
    let current = active.id;
    let target = over.id;

    // swap values current and target in container
    let newContainers = [...containers];
    // let indexCurrent = newContainers.indexOf(current)
    // let indexTarget = newContainers.indexOf(target)
    let temp = newContainers[target];

    newContainers[target] = newContainers[current];
    newContainers[current] = temp;

    // Call API to update menu in backend for both current and target
    updateApiMenu(newContainers[target], target);
    updateApiMenu(newContainers[current], current);

    setContainers(newContainers);

    setParent(over ? over.id : null);
  }

  console.log("containers", containers);
  
  // Show login page if not authenticated
  if (!isAuthenticated) {
    return (
      <ThemeProvider theme={theme}>
        <Login onLogin={handleLogin} />
      </ThemeProvider>
    );
  }
  
  return (
    <ThemeProvider theme={theme}>
      <div className="App" style={{ backgroundColor: "" }}>
        <Container
          sx={{
            padding: "16px",
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h2">Escoge tus platos</Typography>
            <Button 
              variant="outlined" 
              onClick={handleLogout}
              sx={{ textTransform: 'none' }}
            >
              Cerrar Sesión
            </Button>
          </Box>
          <br></br>

          <Typography variant="h3">Semana del {currentWeek ? currentWeek.start.toLocaleDateString() : ""} al {currentWeek ? currentWeek.end.toLocaleDateString() : ""}</Typography>

          <br></br>
          <br></br>

          <Drawer
            // style={{ backgroundColor: "red" }}
            anchor="bottom"
            open={listVisible}
            onClose={() => toggleDrawer(false)}
          >
            <FavoritesList
              onClose={(item, idx) => toggleDrawer(false, item, idx)}
              idx={selectedItem}
              menuDishName={containers[selectedItem]}
            />
          </Drawer>
          <br></br>

          <DndContext
            onDragEnd={handleDragEnd}
            sensors={sensors}
          >
            <Grid2 container spacing={0} direction={"row"}>
              <Grid2 container size={3}>
                <Box sx={{ marginTop: "22px" }}>Lunes</Box>
                <Box sx={{ marginTop: "22px" }}>Martes</Box>
                <Box sx={{ marginTop: "22px" }}>Mierc</Box>
                <Box sx={{ marginTop: "22px" }}>Jueves</Box>
                <Box sx={{ marginTop: "22px" }}>Viernes</Box>
                <Box sx={{ marginTop: "22px" }}>Sabad</Box>
                <Box sx={{ marginTop: "22px" }}>Domingo</Box>
              </Grid2>

              <Grid2 container spacing={1} size={9}>
                {containers.map((value, id) => (
                  // We updated the Droppable component so it would accept an `id`
                  // prop and pass it to `useDroppable`
                  <Droppable key={id} id={id}>
                    {/* {parent === id ? draggableMarkup : ""} */}
                    <Draggable
                      id={id}
                      once={(e) => {
                        e.stopPropagation();
                        console.log("aaa");
                        toggleDrawer(true, null, id);
                      }}
                      name={value}
                    ></Draggable>
                  </Droppable>
                ))}
              </Grid2>
            </Grid2>
          </DndContext>

          {/* <WeeklyList /> */}
        </Container>
      </div>
    </ThemeProvider>
  );
}

export default App;

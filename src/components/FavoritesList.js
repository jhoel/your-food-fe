import { Button, Chip, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { useEffect, useState } from "react";

// Component for displaying the list of favorite items
const listOfDishes = [
  { name: "Lentejas", type: "almuerzo", preference: 7 },
  { name: "Ceviche", type: "almuerzo", preference: 10 },
  { name: "Papa a la Huancaína", type: "almuerzo", preference: 8 },
  { name: "Ocopa", type: "almuerzo", preference: 7 },
  { name: "Tiradito", type: "almuerzo", preference: 9 },
  { name: "Choclo con Queso", type: "desayuno", preference: 6 },
  { name: "Lomo Saltado", type: "cena", preference: 10 },
  { name: "Ají de Gallina", type: "almuerzo", preference: 9 },
  { name: "Rocoto Relleno", type: "cena", preference: 8 },
  { name: "Pollo a la Brasa", type: "cena", preference: 10 },
  { name: "Carapulcra", type: "almuerzo", preference: 7 },
  { name: "Seco de Cabrito", type: "almuerzo", preference: 8 },
  { name: "Tacu Tacu", type: "cena", preference: 7 },
  { name: "Arroz Chaufa", type: "cena", preference: 9 },
  { name: "Anticuchos", type: "cena", preference: 9 },
  { name: "Chicharrón", type: "desayuno", preference: 8 },
  { name: "Causa Limeña", type: "almuerzo", preference: 8 },
  { name: "Juane", type: "almuerzo", preference: 7 },
  { name: "Sopa Seca", type: "almuerzo", preference: 7 },
  { name: "Pachamanca", type: "almuerzo", preference: 9 },
  { name: "Cuy Chactado", type: "cena", preference: 8 },
  { name: "Adobo Arequipeño", type: "desayuno", preference: 8 },
  { name: "Sopa a la Criolla", type: "almuerzo", preference: 7 },
  { name: "Caldo de Gallina", type: "desayuno", preference: 8 },
  { name: "Sudado de Pescado", type: "almuerzo", preference: 7 },
  { name: "Chupe de Camarones", type: "almuerzo", preference: 9 },
  { name: "Arroz con Pato", type: "almuerzo", preference: 8 },
  { name: "Estofado de Pollo", type: "almuerzo", preference: 7 },
  { name: "Mondonguito a la Italiana", type: "almuerzo", preference: 6 },
  { name: "Arroz Tapado", type: "almuerzo", preference: 7 },
  { name: "Escabeche de Pescado", type: "almuerzo", preference: 7 },
  { name: "Cau Cau", type: "almuerzo", preference: 7 },
  { name: "Leche de Tigre", type: "almuerzo", preference: 9 },
  { name: "Parihuela", type: "almuerzo", preference: 8 },
  { name: "Picante de Mariscos", type: "almuerzo", preference: 8 },
  { name: "Seco de Res", type: "almuerzo", preference: 8 },
  { name: "Chanfainita", type: "almuerzo", preference: 6 },
  { name: "Malaya Dorada", type: "cena", preference: 7 },
  { name: "Chupe de Ollucos", type: "almuerzo", preference: 6 },
  { name: "Tacacho con Cecina", type: "desayuno", preference: 8 },
  { name: "Sancochado", type: "almuerzo", preference: 7 },
  { name: "Chancho al Palo", type: "almuerzo", preference: 9 },
  { name: "Pollo a la Carapulcra", type: "almuerzo", preference: 7 },
  { name: "Patasca", type: "desayuno", preference: 7 },
  { name: "Chairo", type: "almuerzo", preference: 6 },
  { name: "Tequeños con Palta", type: "desayuno", preference: 8 },
  { name: "Tallarines Verdes", type: "almuerzo", preference: 9 },
  { name: "Tallarines Rojos", type: "almuerzo", preference: 8 },
  { name: "Chicharrón de Pescado", type: "almuerzo", preference: 8 },
  { name: "Cabrito a la Norteña", type: "almuerzo", preference: 8 },
  { name: "Locro de Pecho", type: "almuerzo", preference: 7 },
  { name: "Solterito de Queso", type: "almuerzo", preference: 7 },
  { name: "Mazamorra Morada", type: "postre", preference: 9 },
  { name: "Arroz Zambito", type: "postre", preference: 7 },
  { name: "Picarones", type: "postre", preference: 9 },
  { name: "Suspiro a la Limeña", type: "postre", preference: 10 },
  { name: "Turrón de Doña Pepa", type: "postre", preference: 8 },
  { name: "Costillar Frito", type: "almuerzo", preference: 7 },
  { name: "Pebre Arequipeño", type: "almuerzo", preference: 6 },
  { name: "Pastel de Papa", type: "almuerzo", preference: 7 },
  { name: "Americano Arequipeño", type: "desayuno", preference: 7 },
];

function FavoritesList({ onClose, idx }) {
  const [selectedItem, setSelectedItem] = useState(null);
  const [isBreakfast, setIsBreakfast] = useState(false);
  const [isLunch, setIsLunch] = useState(false);
  const [isDinner, setIsDinner] = useState(false);

  useEffect(() => {
    if (idx % 3 === 0) {
      setIsBreakfast(true);
    } else if (idx % 3 === 1) {
      setIsLunch(true);
    } else {
      setIsDinner(true);
    }
  }, [idx]);

  function handleSelectItem(item) {
    if (selectedItem === null || selectedItem !== item) {
      setSelectedItem(item);
    } else {
      console.log('complete select this item');
      onClose(item, idx);
    }
  }

  function filterDish(item) {
    if (isBreakfast) {
      if (item.type === "desayuno") {
        return true;
      }
    } if (isLunch) {
      if (item.type === "almuerzo") {
        return true;
      }
    } if (isDinner) {
      if (item.type === "cena") {
        return true;
      }
    }
    return false;
  }

  return (
    <Box px={2} py={2} sx={{ height: '85vh' }}>
      <Typography variant="h2">Recomendaciones
        {/* {selectedItem} -- {idx} */}
      </Typography>
      {/* space */}
      <Box mb={1} />
      <Chip label="desayuno"
        clickable
        skipFocusWhenDisabled={true}
        variant={isBreakfast ? "filled" : "outlined"}
        color="yellow"
        onClick={() => setIsBreakfast(!isBreakfast)}
        // sx={{ backgroundColor: "#FFD700", color: "#131313" }}
      />
      <Chip label="almuerzo"
        clickable
        skipFocusWhenDisabled={true}
        variant={isLunch ? "filled" : "outlined"}
        color="blue"
        onClick={() => setIsLunch(!isLunch)}
      />
      <Chip label="cena"
        clickable
        skipFocusWhenDisabled
        variant={isDinner ? "filled" : "outlined"}
        color="purple"
        onClick={() => setIsDinner(!isDinner)}
      />
      <Box mb={2} />
      <Box>
        {listOfDishes
        .filter((dish) => filterDish(dish))
        .map((dish, index) => (
          <Box key={index} mt={1}
            onClick={() => {handleSelectItem(dish.name)}}
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            backgroundColor={selectedItem === dish.name ? "#FFE3B8" : "#FFF4E4"}
            color="#131313"
            padding="10px 20px 10px 12px"
            borderRadius="10px"
          >
            <Typography variant="body1">{dish.name}</Typography>
            <Typography variant="body2">Hace: 2 sem</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default FavoritesList;

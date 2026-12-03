import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  TextareaAutosize,
} from "@mui/material";
import axios from "axios";
import { toast } from "react-toastify";

const PlantForm = () => {
  const [plantTypes, setPlantTypes] = useState([]);

  const { id } = useParams();
  const navigation = useNavigate();

  useEffect(() => {
    if (id) {
      getData();
    }
  }, []);

  useEffect(() => {
    getTypes();
  }, []);

  const [newPlant, setNewPlant] = useState({
    plantName: "",
    type: "",
    price: "",
    description: "",
    image: "",
    favourite: false,
  });

  const getData = async () => {
    try {
      let apiResponse = await axios.get(
        `https://greenspace-backend-9irj.onrender.com/plants/${id}`,
      );
      if (apiResponse.status === 200) {
        setNewPlant({
          ...newPlant,
          plantName: apiResponse.data.plantName,
          type: apiResponse.data.type,
          price: apiResponse.data.price,
          description: apiResponse.data.description,
          image: apiResponse.data.image,
          favourite: apiResponse.data.favourite,
        });
      } else {
        toast.error("Api Calling Failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Api Calling Failed");
    }
  };

  const getTypes = async () => {
    try {
      let apiResponse = await axios.get(
        "https://greenspace-backend-9irj.onrender.com/types",
      );
      if (apiResponse.status === 200) {
        setPlantTypes(apiResponse.data);
      } else {
        toast.error("type api failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("type api failed");
    }
  };

  const onEditClick = async () => {
    try {
      if (
        newPlant.plantName === "" ||
        newPlant.type === "" ||
        newPlant.price === "" ||
        newPlant.description === "" ||
        newPlant.image === ""
      ) {
        toast.warning("Fill All Fields");
      } else if (Number(newPlant.price) <= 0) {
        toast.warning("Price must be greater than 0");
      } else {
        let apiResponse = await axios.put(
          `https://greenspace-backend-9irj.onrender.com/plants/${id}`,
          newPlant,
        );
        if (apiResponse.status === 200) {
          toast.success("Edited Successfully");
          navigation("/garden");
        }
      }
    } catch (error) {
      console.log(error);
      toast.error("Api Calling Failed");
    }
  };

  const onSaveClick = async () => {
    try {
      if (
        newPlant.plantName === "" ||
        newPlant.type === "" ||
        newPlant.price === "" ||
        newPlant.description === "" ||
        newPlant.image === ""
      ) {
        toast.warning("Fill All Fields");
      } else if (Number(newPlant.price) <= 0) {
        toast.warning("Price must be greater than 0");
      } else {
        let apiResponse = await axios.post(
          "https://greenspace-backend-9irj.onrender.com/plants",
          newPlant,
        );
        if (apiResponse.status === 201) {
          toast.success("Added Successfully");
          navigation("/garden");
        } else {
          toast.error("Api Calling Failed");
        }
      }
    } catch (error) {
      console.log(error);
      toast.error("Couldnt add");
    }
  };

  return (
    <Box
      component={"article"}
      className="backdrop-blur-sm  border border-white/60 rounded-3xl py-5 px-4 shadow-xl flex flex-col gap-5 w-full md:w-3/5 bg-linear-to-br from-[#000000e1] to-[#0000008f] max-w-100 md:max-w-130 "
      sx={{
        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: "white",
          borderRadius: "12px",
        },
        "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": {
          borderColor: "rgba(255, 255, 255, 0.5)",
        },
        "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
          {
            borderColor: "#4ade80",
          },
        "& .MuiInputLabel-root": {
          color: "rgba(255, 255, 255, 0.7)",
        },
        "& .MuiInputLabel-root.Mui-focused": {
          color: "#4ade80",
        },
        "& .MuiOutlinedInput-input": {
          color: "white",
        },
        backgroundColor: "rgba(0, 0, 0, 0.2)",
        borderRadius: "12px",
      }}
    >
      <NavLink
        to="/garden"
        className="absolute top-2 right-3 flex items-center gap-1 p-2 md:px-4 rounded-full text-xs sm:text-sm bg-white/70 border border-white/90 font-extrabold text-[#002b00] "
      >
        <FaArrowLeft size={12} /> My Garden
      </NavLink>

      <h1 className="text-4xl font-extrabold text-green-400  tracking-tight leading-0.5 mt-2 font-['Comic_Relief',serif] ">
        Plant Info
      </h1>
      <p className="text-white mb-3 font-medium text-sm ">
        Upgrade your garden with a plant
      </p>

      <TextField
        id="plantName"
        label="Plant Name"
        variant="outlined"
        size="small"
        onChange={(e) =>
          setNewPlant({ ...newPlant, plantName: e.target.value })
        }
        value={newPlant.plantName}
      />

      <div className="flex flex-col gap-2">
        <FormControl
          variant="outlined"
          sx={{
            "& .MuiInputLabel-root": { top: -8 },
          }}
        >
          <InputLabel id="plantType">Type</InputLabel>
          <Select
            labelId="plantType"
            id="plantType"
            label="type"
            size="small"
            onChange={(e) => setNewPlant({ ...newPlant, type: e.target.value })}
            value={newPlant.type}
          >
            {plantTypes
              ?.filter((each) => each.text !== "")
              .map((each, index) => (
                <MenuItem value={each.text} key={index}>
                  {each.name}
                </MenuItem>
              ))}
          </Select>
        </FormControl>
      </div>

      <TextField
        id="outlined-basic"
        label="Enter price"
        variant="outlined"
        size="small"
        type="number"
        onChange={(e) => setNewPlant({ ...newPlant, price: e.target.value })}
        value={newPlant.price}
      />

      <TextareaAutosize
        aria-label="Description"
        minRows={3}
        maxRows={5}
        placeholder="Description"
        className="w-full border border-white rounded-xl p-3 outline-none focus:border-[#4ade80] hover:border-white/70  placeholder-white/80 focus:placeholder-[#4ade80] text-white"
        onChange={(e) =>
          setNewPlant({ ...newPlant, description: e.target.value })
        }
        value={newPlant.description}
      />

      <TextField
        id="outlined-basic"
        label="Transparent Plant Image Link"
        variant="outlined"
        size="small"
        onChange={(e) => setNewPlant({ ...newPlant, image: e.target.value })}
        value={newPlant.image}
      />

      <Stack
        direction={"row"}
        className="mt-1"
        sx={{
          justifyContent: "center",
        }}
      >
        {id ? (
          <Button
            type="button"
            variant="contained"
            sx={{
              color: "white",
              px: 5,
              borderRadius: 3,
              fontFamily: "Comic Relief,serif",
              fontWeight: 600,
            }}
            className="bg-linear-to-b from-yellow-500 to-yellow-950 buttonClickRubber"
            onClick={onEditClick}
          >
            Edit
          </Button>
        ) : (
          <Button
            type="button"
            variant="contained"
            sx={{
              color: "white",
              px: 5,
              borderRadius: 3,
              fontFamily: "Comic Relief,serif",
              fontWeight: 600,
            }}
            className="bg-linear-to-b from-green-500 to-green-950 hoverButton active:scale-[0.95]"
            onClick={onSaveClick}
          >
            Save
          </Button>
        )}
      </Stack>
    </Box>
  );
};

export default PlantForm;

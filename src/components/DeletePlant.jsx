import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import { FiTrash2 } from "react-icons/fi";
import { Stack } from "@mui/material";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const DeletePlant = ({ plantData, styles, getData,buttonText }) => {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

   const navigate = useNavigate()

  const onDeleteClick=async()=>{
    try {
      let apiResponse = await axios.delete(`https://greenspace-backend-9irj.onrender.com/plants/${plantData.id}`)
      handleClose()
      if (apiResponse.status===200) {
        toast.success("DELETED")
        if (getData) {
          getData()
        }else{
          navigate("/garden")
        }
      }else{
        toast.error("Couldnt Delete")
      }
    } catch (error) {
      console.log(error);
      toast.error("Couldnt Delete")
    }
    
  }

  return (
    <>
      <Button onClick={handleOpen} sx={styles} title="delete">
        <FiTrash2 size={16} /> {buttonText} 
      </Button>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: { xs: "90%", sm: 400 },
            outline: "none",
          }}
          className="rounded-3xl bg-linear-to-br from-[#021a05]/95 via-black/90 to-red-950/85 backdrop-blur-xl border border-white/40 p-6 text-center flex flex-col items-center"
        >
          <div className="w-14 h-14 rounded-full bg-red-500/20 border border-red-400/40 flex items-center justify-center text-red-400 mb-3">
            <FiTrash2 size={26} />
          </div>

          <Typography
            id="modal-modal-title"
            variant="h5"
            sx={{
              fontFamily: "'Comic Relief', serif",
              fontWeight: 800,
              color: "white",
              mb: 1,
            }}
          >
            Delete Plant?
          </Typography>

          <Typography
            id="modal-modal-description"
            sx={{
              color: "rgba(255, 255, 255, 0.8)",
              mb: 3.5,
              wordBreak:"break-all"
            }}
          >
            Are you sure you want to remove
            <span className="text-red-600 text-sm mx-1 font-bold ">
              {plantData?.plantName?.toUpperCase()}
            </span>
            from your garden? This cannot be undone.
          </Typography>
          <Stack direction={"row"} spacing={2} className="items-center w-full">
            <Button
              onClick={handleClose}
              variant="outlined"
              sx={{
                py: 1.1,
                borderRadius: 3,
                color: "white",
                borderColor: "rgba(255, 255, 255, 0.4)",
                textTransform: "none",
                fontWeight: 700,
                width: "100%",
              }}
            >
              Cancel
            </Button>

            <Button
              variant="contained"
              sx={{
                py: 1.1,
                borderRadius: 3,
                bgcolor: "#dc2626",
                color: "white",
                textTransform: "none",
                fontWeight: 700,
                width: "100%",
              }}
              onClick={onDeleteClick}
            >
              Delete
            </Button>
          </Stack>
        </Box>
      </Modal>
    </>
  );
};

export default DeletePlant;

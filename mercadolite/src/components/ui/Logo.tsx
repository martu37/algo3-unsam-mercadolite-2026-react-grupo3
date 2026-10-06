import { Avatar, Box} from "@mui/material";
import { blue } from "@mui/material/colors";

export function Logo() {
    return (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
            <Avatar variant="rounded" sx={{bgcolor: blue[600], width: 50, fontSize: '1.5rem'}} >
                M
            </Avatar>
            <h3>MercadoLite</h3>
        </Box>

)
}
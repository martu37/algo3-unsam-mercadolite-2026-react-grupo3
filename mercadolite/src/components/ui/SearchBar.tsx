import SearchIcon from '@mui/icons-material/Search';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';

export default function SearchBar() {
    return(
        <TextField 
        variant="outlined"
        size="small"
        placeholder="Buscar por nº o cliente"
        slotProps={{
        input: {
          endAdornment: (
            <InputAdornment position="end">
              <IconButton edge="end" aria-label="buscar">
                <SearchIcon />
              </IconButton>
            </InputAdornment>
            ),
        }
        }}
        />
    );
}
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        primary: {
            main: '#000000',
            dark: '#000000',
            light: '#000000',
            contrastText: '#ffffff',
        },
    },
})

export default function Profile(props) {
    return (
        <ThemeProvider 
            theme={theme}
        >

            <div className="circle">

                <Avatar alt="Devin Seay" 
                src={props.src}
                sx={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    justifyContent: 'center',
                    filter: 'grayscale(100%)',
                }}
                />
            </div>
        </ThemeProvider>
    )
}
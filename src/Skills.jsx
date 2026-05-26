import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import Paper from '@mui/material/Paper';

const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: 'var(--code-bg)',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: 'var(--text-h)',
    border: '1px solid var(--border)',
    borderRadius: '10px',
  }));
export default function Skills() {
    return (
        <Stack 
        direction="column" 
        spacing={4} 
        sx={{ margin: '40px' }}
        justifyContent="center"
        alignItems="center"
        >
            <Item><code>Machine Learning Engineering</code></Item>
            <Item><code>Data Science</code></Item>
            <Item><code>IoT</code></Item>
        </Stack>
    )
}
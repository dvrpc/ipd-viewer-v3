import { Box, Grid, Paper, Typography, styled } from '@mui/material';

const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));


interface Props {
    label: string;
}
function IndicatorExpandableContent(props: any) {
    const { label } = props
    return (
        <Grid item xs={12}>
            <Item>

                {label}
            </Item>
        </Grid>

    );
}

export default IndicatorExpandableContent;

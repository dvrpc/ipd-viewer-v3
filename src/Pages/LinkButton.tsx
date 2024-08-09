import { Box, Button, styled, SvgIcon, Typography } from "@mui/material";

interface Props {
    Icon: typeof SvgIcon,
    handleClick: () => void;
    title: string;
    description?: string;
}

const StyledLinkButton = styled(Button)(({ theme }) => ({
    backgroundColor: theme.palette.secondary.light,
    color: 'white',
    '&:hover': {
        background: theme.palette.primary.light,
        color: 'black',
    },
    width: '100%',
    height: '80px',
}));

const StyledLinkButtonWrapper = styled(Box)(({ theme }) => ({
    display: 'flex',
    width: '100%',
    paddingX: theme.spacing(4),
    gap: theme.spacing(2),
    alignItems: 'center',
}));

const StyledLinkButtonTextWrapper = styled(Box)({
    display: 'flex',
    flexDirection: 'column',
    textAlign: 'left',
});

function LinkButton(props: Props) {

    const { Icon, handleClick, title, description } = props

    return (
        <StyledLinkButton variant="contained" onClick={handleClick}>
            <StyledLinkButtonWrapper>
                <Icon sx={{ fontSize: '50px' }} />
                <StyledLinkButtonTextWrapper>
                    <Typography fontWeight={700} variant="h3">
                        {title}
                    </Typography>
                    <Typography fontWeight={700} variant="body1">
                        {description}
                    </Typography>
                </StyledLinkButtonTextWrapper>
            </StyledLinkButtonWrapper>
        </StyledLinkButton>
    )
}



export default LinkButton;
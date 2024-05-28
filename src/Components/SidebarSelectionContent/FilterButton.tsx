import { Checkbox, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';

interface Props {
    text: string;
    active: boolean;
    updateButtonGroup: (indicator: string) => void
}

function FilterButton(props: Props) {
    const { text, active, updateButtonGroup } = props;

    const handleClick = () => {
        updateButtonGroup(text)
    }

    return (
        <ListItem
            key={text}
            disablePadding
        >
            <ListItemButton role={undefined} onClick={handleClick} dense>
                <ListItemIcon>
                    <Checkbox
                        edge="start"
                        checked={active}
                        tabIndex={-1}
                        disableRipple
                    />
                </ListItemIcon>
                <ListItemText id={text} primary={text} />

            </ListItemButton>
        </ListItem>)

}

export default FilterButton;

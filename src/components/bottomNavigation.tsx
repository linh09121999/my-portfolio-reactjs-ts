import React from 'react';
import { Box, BottomNavigation, BottomNavigationAction } from '@mui/material'
import { useGlobal } from '../context/GlobalContext';

const BottomNavigations: React.FC = () => {

    const {
        pages,
        scrollTo,
        selectBottomNavigations,
        setSelectBottomNavigations,
        isMobile490
    } = useGlobal();

    const sxBox = {
        display: 'flex',
        justifyContent: 'center',
        width: '100%',
    }

    const sxBottomNavigation = {
        position: "fixed",
        bottom: '0',
        height: '65px ',
        background: 'var(--gradient-primary)',
        width: '100%',
        zIndex: 10,
        boxShadow: "0 -2px 10px rgba(0,0,0,0.1)", // nhẹ nhàng
        backdropFilter: "blur(10px)", // hiệu ứng mờ nền sau (nếu dùng background translucent)
    }

    const sxBottomNavigationAction = {
        minWidth: '0 !important',
        color: 'var(--color-white)',
        fontSize: '20pt',
        padding: 0,
        "&.Mui-selected": {
            color: 'var(--color-white)',
            transition: "all 0.3s ease",
            background: isMobile490 ? " rgba(255, 255, 255, 0.15)" : "transparent"
        },
        "& .MuiBottomNavigationAction-label": {
            display: "none",
        },
        "&.Mui-selected .MuiBottomNavigationAction-label": {
            fontSize: '11pt',
            display: isMobile490 ? "none" : "block",
            transition: "all 0.3s ease",
        },
    }

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>, value: string) => {
        setSelectBottomNavigations(value);
    }

    return (
        <Box sx={sxBox}>
            <BottomNavigation
                showLabels={false}
                sx={sxBottomNavigation}
                value={selectBottomNavigations}
                onChange={handleChange}
            >
                {pages.map((page, index) => (
                    <BottomNavigationAction
                        key={page.id}
                        label={page.label}
                        value={page.id}
                        icon={page.icon}
                        sx={sxBottomNavigationAction}
                        onClick={() => {
                            setSelectBottomNavigations(page.id)
                            scrollTo(page.id)
                        }}
                    >

                    </BottomNavigationAction>
                ))}
            </BottomNavigation>
        </Box>
    )
}

export default BottomNavigations;
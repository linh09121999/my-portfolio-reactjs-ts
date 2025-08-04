import React, { useState, useRef } from 'react';
import { styled, Stack, Badge, Avatar, Box, IconButton, Button } from '@mui/material';
import { useGlobal } from '../context/GlobalContext';

const StyledBadge = styled(Badge)(({ theme }) => ({
    width: '240px',
    height: '240px',
    '& .MuiBadge-badge': {
        backgroundColor: '#44b700',
        color: '#44b700',
        boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
        '&::after': {
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            animation: 'ripple 1.2s infinite ease-in-out',
            border: '1px solid currentColor',
            content: '""',
        },
    },
    '@keyframes ripple': {
        '0%': {
            transform: 'scale(.8)',
            opacity: 1,
        },
        '100%': {
            transform: 'scale(2.4)',
            opacity: 0,
        },
    },
}));

const Header: React.FC = () => {
    const anchorOrigin = { vertical: 'bottom', horizontal: 'right' }
    const sxBox = {
        position: "relative",
        width: '240px',
        height: '240px',
        "&:hover .overlay": { opacity: 1 },
        borderRadius: "50%",
        overflow: "hidden",
        cursor: "pointer",
    }
    const sxAvata = { width: "100%", height: "100%" }
    const sxBoxHover = {
        position: "absolute",
        top: '50%',
        left: 0,
        width: "100%",
        height: "50%",
        bgcolor: "rgba(0,0,0,0.4)",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: 0,
        transition: "opacity 0.3s",
    }
    const sxIconButton = { color: "white" }

    const sxButton = {
        display: 'flex',
        background: "transparent",
        boxShadow: 'var(--shadow-water)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        color: 'var(--color-white)',
        backdropFilter: 'blue(8px)',
        alignItems: 'center',
        fontSize: '18px',
        borderRadius: '8px',
        textTransform: "none",
        lineHeight: '1.6',
        transition: 'all 0.2s',
        padding: '8px 15px',
    }
    const { userInfo, isMobileDevice, gmailUrl, mapUrl, icon, isMobile490, isW992 } = useGlobal();
    const inputRef = useRef<HTMLInputElement | null>(null);

    const [avatarUrl, setAvatarUrl] = useState<string | null>(userInfo.avatar);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e: ProgressEvent<FileReader>) => {
            setAvatarUrl(e.target?.result as string);
        }
        reader.readAsDataURL(file);
    }

    const handleClick = () => inputRef.current?.click()

    return (
        <header className='mb-[10px] z-1 relative didden shadow-sm after:absolute after:bottom-0 after:left-0 after:w-full after:h-[4px] after:bg-gradient-to-r after:from-black after:to-green-500 after:z-10'>
            <div className='mb-[10px] backdrop-blur-[4px] '>
                <div className='md:max-w-[1500px] md:mx-auto md:py-[10px] md:px-[20px] md:relative'>
                    <div className={` items-center gap-[30px] relative z-1 ${isW992 ? "grid justify-center" : "flex"}`}>
                        <div className={`${isW992 ? " justify-self-center" : ""} w-[250px] h-[250px] rounded-full items-center justify-center object-cover transition-all duration-300 ease shadow-sm hover:shadow-lg `}>
                            <Stack direction="row" spacing={2}>
                                <StyledBadge
                                    overlap="circular"
                                    anchorOrigin={anchorOrigin}
                                    variant="dot"
                                >
                                    <Box
                                        sx={sxBox}
                                        onClick={handleClick}
                                    >
                                        <Avatar
                                            src={avatarUrl}
                                            alt="avatar"
                                            sx={sxAvata}
                                        />
                                        <Box
                                            className="overlay"
                                            sx={sxBoxHover}
                                        >
                                            <IconButton sx={sxIconButton}>
                                                {icon.iconCamera}
                                            </IconButton>
                                        </Box>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            ref={inputRef}
                                            style={{ display: "none" }}
                                            onChange={handleFileChange}
                                        />
                                    </Box>
                                </StyledBadge >
                            </Stack>
                        </div>
                        <div className='grid gap-2'>
                            <h1 className={`text-yellow-100 text-[50px] font-bold ${isW992 ? "text-center" : ""}`}>{userInfo.username}</h1>
                            <div className={`${isW992 ? "justify-self-center" : ""} bg-job flex w-fit py-[8px] px-[18px] rounded-[30px] text-[21px] mb-[8px] bg-green-50/5 backdrop-blur-[4px] text-green-50 transition-all duration-300 ease border-[1px] border-solid border-green-500/20 hover:bg-green-50/15`}>
                                {userInfo.job}
                            </div>
                            <div className={`flex flex-wrap gap-[15px] ${isMobile490 ? "justify-self-center p-4" : ""}`}>
                                <Button className="contact-item "
                                    variant="outlined"
                                    href={isMobileDevice ? `tel:${userInfo.phone}` : undefined}
                                    onClick={() => {
                                        if (!isMobileDevice) alert("Chỉ gọi được trên điện thoại!");
                                    }}
                                    sx={sxButton}>
                                    {icon.iconPhone}
                                    {userInfo.phone}
                                </Button>
                                <Button className="contact-item"
                                    variant="outlined"
                                    href={gmailUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    sx={sxButton}
                                >
                                    {icon.iconEmail}
                                    {userInfo.email}
                                </Button>
                                <Button className="contact-item"
                                    variant="outlined"
                                    href={mapUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    sx={sxButton}
                                >
                                    {icon.iconMap}
                                    {userInfo.address}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header
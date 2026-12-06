import { useEffect, useState, createContext } from 'react'
import { Link, Route, Routes, useNavigate } from 'react-router-dom'
import NotFound from '../errors/NotFound'
import {  } from '../../App'
import { useSnackbar } from 'notistack'
import { Card, CardContent, Container, Grid2, Box, Typography, Button, Dialog, DialogTitle, DialogActions, DialogContent, IconButton, DialogContentText, Stack, Tooltip, Skeleton, Avatar } from '@mui/material'
import LoadingButton from '@mui/material/Button'
import ProfilePicture from '../../components/ProfilePicture'
import BadgeRoundedIcon from '@mui/icons-material/BadgeRounded';
import SecurityRoundedIcon from '@mui/icons-material/SecurityRounded';
import CloseIcon from '@mui/icons-material/CloseRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import PublicIcon from '@mui/icons-material/PublicRounded';
import FileUploadIcon from '@mui/icons-material/FileUploadRounded';
import PageHeader from '../../components/PageHeader'
import http from "../../http";

import { useAuth } from "../../functions/AuthProvider";
import ViewProfile from './ViewProfile'
import ViewSecurity from './ViewSecurity'
import EditProfile from './EditProfile'

export const ProfileContext = createContext(null);

export default function ProfileRoutes() {
    const { user, setUser, loading } = useAuth();
    const { enqueueSnackbar } = useSnackbar();
    const [activePage, setActivePage] = useState(null);
    const navigate = useNavigate();
    const [changePictureDialog, setChangePictureDialog] = useState(false);
    const [loadingPicture, setLoadingPicture] = useState(false);

    const handleChangePictureDialogClose = () => {
        setChangePictureDialog(false);
    }

    const handleChangePictureDialogOpen = () => {
        setChangePictureDialog(true);
    }

    const handlePictureChange = (e) => {
        setLoadingPicture(true);
        const formData = new FormData();
        formData.append("file", e.target.files[0]);
        http.post("/user/Upload", formData, { headers: { "Content-Type": "multipart/form-data" } }).then((res) => {
            if (res.status === 200) {
                enqueueSnackbar("Profile picture updated successfully!", { variant: "success" });
                setUser(res.data);
                setLoadingPicture(false);
                handleChangePictureDialogClose();
            } else {
                enqueueSnackbar("Profile picture update failed!", { variant: "error" });
                setLoadingPicture(false);
                handleChangePictureDialogClose();
            }
        }).catch((err) => {
            enqueueSnackbar("Profile picture update failed! " + err.response.data.message, { variant: "error" });
            setLoadingPicture(false);
            handleChangePictureDialogClose();
        })
    }

    // Wait for the login refresh to finish before deciding the visitor is logged out.
    useEffect(() => {
        if (!loading && !user) {
            enqueueSnackbar("You must be logged in to view this page", { variant: "error" });
            navigate("/login");
        }
    }, [loading, user, enqueueSnackbar, navigate])

    return (
        <ProfileContext.Provider value={{ activePage, setActivePage }}>
            <PageHeader icon={BadgeRoundedIcon} title="My Profile" />
            <Container maxWidth="xl">
                <Grid2 container spacing={2} maxWidth={"xl"} mb={3}>
                    <Grid2 size={{ xs: 12, md: 4, lg: 3 }}>
                        <Card sx={{ mt: "1rem", width: "100%" }}>
                            <CardContent>
                                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
                                    <Box width={"100%"} sx={{ display: "flex", flexDirection: { xs: "row", md: "column" }, alignItems: "center" }}>
                                        {!user && <Skeleton variant='circular'>
                                            <Avatar sx={{ width: ["72px", "96px", "128px"], height: ["72px", "96px", "128px"] }} />
                                        </Skeleton>}
                                        {user &&
                                            <Tooltip title="Change Profile Picture" arrow>
                                                <IconButton onClick={handleChangePictureDialogOpen}>

                                                    {user && <ProfilePicture user={user} sx={{ width: ["72px", "96px", "128px"], height: ["72px", "96px", "128px"] }} />}
                                                </IconButton>
                                            </Tooltip>
                                        }
                                        <Box display="flex" flexDirection="column" alignItems={{ xs: "start", md: "center" }} sx={{ ml: { xs: "1rem", md: "0" } }}>
                                            <Typography variant="h5" fontWeight={700} sx={{ mt: ".5rem" }}>{!user && <Skeleton width={"100px"} />}{user && user.name}</Typography>
                                            <Typography variant="body1">{!user && <Skeleton width={"200px"} />}{user && user.email}</Typography>
                                        </Box>
                                    </Box>
                                    <Button fullWidth variant="contained" sx={{ mt: "1rem" }} LinkComponent={Link} to="/profile/edit" startIcon={<EditRoundedIcon />}>Edit Profile</Button>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid2>
                    <Grid2 size={{ xs: 12, md: 8, lg: 9 }}>
                        <Card sx={{ mt: "1rem" }}>
                            <CardContent>
                                <Box sx={{ alignItems: "center", overflowX: "auto", whiteSpace: "nowrap" }}>
                                    <Button variant={activePage == 1 ? "contained" : "secondary"} startIcon={<BadgeRoundedIcon />} sx={{ mr: ".5rem", fontWeight: 700 }} LinkComponent={Link} to="/profile">Profile Information</Button>
                                    <Button variant={activePage == 4 ? "contained" : "secondary"} startIcon={<SecurityRoundedIcon />} sx={{ fontWeight: 700 }} LinkComponent={Link} to="/profile/security">Account Security</Button>
                                </Box>
                            </CardContent>
                        </Card>
                        <Routes>
                            <Route path="*" element={<NotFound />} />
                            <Route path="/" element={<ViewProfile />} />
                            <Route path="/security" element={<ViewSecurity />} />
                            <Route path="/edit" element={<EditProfile />} />
                        </Routes>
                    </Grid2>
                </Grid2>
            </Container>
            <Dialog open={changePictureDialog} onClose={handleChangePictureDialogClose}>
                <DialogTitle>Change Profile Picture</DialogTitle>
                <Box component="form">
                    <DialogContent sx={{ paddingTop: 0 }}>
                        <DialogContentText>
                            You are currently using a {user ? user.profilePictureType === "gravatar" ? "Gravatar" : "local" : "unknown"} profile picture.
                            <br /><br />
                            To set a new profile picture from your computer, click on the &quot;Upload Image&quot; button below. Switching to Gravatar is currently unavailable.
                            <br /><br />
                            For information on how to set a profile picture on Gravatar, please visit <a href="https://en.gravatar.com/support/">https://en.gravatar.com/support/</a>.
                        </DialogContentText>
                    </DialogContent>
                    <DialogActions>
                        <Stack direction={["column", "row"]} spacing={1}>
                            <Button style={{ justifyContent: "flex-end" }} onClick={handleChangePictureDialogClose} startIcon={<CloseIcon />}>Cancel</Button>
                            <LoadingButton style={{ justifyContent: "flex-end" }} variant="text" startIcon={<PublicIcon />} disabled>Use Gravatar</LoadingButton>
                            <LoadingButton style={{ justifyContent: "flex-end" }} loadingPosition="start" loading={loadingPicture} variant="text" color="primary" startIcon={<FileUploadIcon />} component="label">Upload Image<input type='file' onChange={handlePictureChange} hidden /></LoadingButton>
                        </Stack>
                    </DialogActions>
                </Box>
            </Dialog>
        </ProfileContext.Provider>
    )
}
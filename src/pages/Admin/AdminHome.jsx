import { useContext, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AppContext } from '../../App'
import { Card, CardContent, Grid2, Typography, ButtonBase, Stack, Box } from '@mui/material'
import { makeStyles } from '@mui/styles'
import { AppsRounded, AddRounded, FlagRounded, PeopleRounded, CategoryRounded, WebRounded } from '@mui/icons-material'
import CardTitle from '../../components/CardTitle'
import titleHelper from '../../functions/helpers';
import { LayoutContext } from './AdminRoutes'
import { GridToolbarExport } from '@mui/x-data-grid'

export default function AdminHome() {
    //Routes for admin pages. To add authenication so that only admins can access these pages, add a check for the user's role in the UserContext
    const { setAdminPage } = useContext(AppContext);
    const { setContainerWidth } = useContext(LayoutContext);

    const customToolbar = () => {
        return (
            <GridToolbarExport />
        );
    }

    const useStyles = makeStyles(theme => ({
        outerDiv: {
            '&:hover': {
                "& $divIcon": {
                    opacity: "0.15",
                    bottom: "-28px",
                    right: "-28px",
                    rotate: "-15deg"
                }
            }
        },
        divIcon: {
            opacity: "0",
            transitionDuration: "1s"
        }
    }));

    const iconStyles = { position: "absolute", bottom: "-48px", right: "-48px", width: "128px", height: "128px", transition: "0.5s", display: { xs: "none", md: "initial" } }
    const classes = useStyles();


    useEffect(() => {
        setContainerWidth("xl")
        setAdminPage(true)
    }, [])



    titleHelper("Admin Home")

    return (
        <>
            <Box my={"1rem"}>
                <Card>
                    <CardContent>
                        <CardTitle title="Admin Menu" icon={<AppsRounded />} />
                        <Grid2 container spacing={2} sx={{mt: 2}}>
                            <Grid2 size={{ xs: 12, md: 6 }}>
                                <Card variant='draggable'>
                                    <ButtonBase className={classes.outerDiv} component={Link} to="/staff/projects" sx={{ width: "100%", justifyContent: 'start' }}>
                                        <CardContent sx={{ color: "primary.main" }}>
                                            <Stack direction={{ xs: "row", md: "column" }} alignItems={{ xs: "center", md: "initial" }} spacing={{ xs: "1rem", md: 1 }}>
                                                <WebRounded sx={{ width: { xs: "24px", sm: "36px" }, height: { xs: "24px", sm: "36px" } }} />
                                                <Box>
                                                    <Typography variant="h6" fontWeight={700}>View Projects</Typography>
                                                    <Typography variant="body1" sx={{ display: { xs: "none", sm: "initial" } }}>Manage Projects</Typography>
                                                </Box>
                                            </Stack>
                                        </CardContent>
                                        <WebRounded className={classes.divIcon} sx={iconStyles} />
                                    </ButtonBase>
                                </Card>
                            </Grid2>
                            <Grid2 size={{ xs: 12, md: 6 }}>
                                <Card variant='draggable'>
                                    <ButtonBase className={classes.outerDiv} component={Link} to="/staff/projects?new=true" sx={{ width: "100%", justifyContent: 'start' }}>
                                        <CardContent sx={{ color: "primary.main" }}>
                                            <Stack direction={{ xs: "row", md: "column" }} alignItems={{ xs: "center", md: "initial" }} spacing={{ xs: "1rem", md: 1 }}>
                                                <AddRounded sx={{ width: { xs: "24px", sm: "36px" }, height: { xs: "24px", sm: "36px" } }} />
                                                <Box>
                                                    <Typography variant="h6" fontWeight={700}>Create Project</Typography>
                                                    <Typography variant="body1" sx={{ display: { xs: "none", sm: "initial" } }}>Create a New Project</Typography>
                                                </Box>
                                            </Stack>
                                        </CardContent>
                                        <AddRounded className={classes.divIcon} sx={iconStyles} />
                                    </ButtonBase>
                                </Card>
                            </Grid2>
                            <Grid2 size={{ xs: 12, md: 6 }}>
                                <Card variant='draggable'>
                                    <ButtonBase className={classes.outerDiv} component={Link} to="/staff/users" sx={{ width: "100%", justifyContent: 'start' }}>
                                        <CardContent sx={{ color: "primary.main" }}>
                                            <Stack direction={{ xs: "row", md: "column" }} alignItems={{ xs: "center", md: "initial" }} spacing={{ xs: "1rem", md: 1 }}>
                                                <PeopleRounded sx={{ width: { xs: "24px", sm: "36px" }, height: { xs: "24px", sm: "36px" } }} />
                                                <Box>
                                                    <Typography variant="h6" fontWeight={700}>Users</Typography>
                                                    <Typography variant="body1" sx={{ display: { xs: "none", sm: "initial" } }}>Manage Users</Typography>
                                                </Box>
                                            </Stack>
                                        </CardContent>
                                        <PeopleRounded className={classes.divIcon} sx={iconStyles} />
                                    </ButtonBase>
                                </Card>
                            </Grid2>
                            <Grid2 size={{ xs: 12, md: 6 }}>
                                <Card variant='draggable'>
                                    <ButtonBase className={classes.outerDiv} component={Link} to="/staff/categories" sx={{ width: "100%", justifyContent: 'start' }}>
                                        <CardContent sx={{ color: "primary.main" }}>
                                            <Stack direction={{ xs: "row", md: "column" }} alignItems={{ xs: "center", md: "initial" }} spacing={{ xs: "1rem", md: 1 }}>
                                                <CategoryRounded sx={{ width: { xs: "24px", sm: "36px" }, height: { xs: "24px", sm: "36px" } }} />
                                                <Box>
                                                    <Typography variant="h6" fontWeight={700}>Categories</Typography>
                                                    <Typography variant="body1" sx={{ display: { xs: "none", sm: "initial" } }}>Manage Categories</Typography>
                                                </Box>
                                            </Stack>
                                        </CardContent>
                                        <CategoryRounded className={classes.divIcon} sx={iconStyles} />
                                    </ButtonBase>
                                </Card>
                            </Grid2>
                        </Grid2>

                    </CardContent>
                </Card>
            </Box>
        </>
    )
}


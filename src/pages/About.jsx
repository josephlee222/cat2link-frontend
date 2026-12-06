import { useState, useEffect } from 'react';
import { Card, CardContent, CardMedia, Container, Typography, Divider, Dialog, DialogContent, DialogActions, DialogTitle, Button, Grid2, Box, Tabs, Tab, Stack, ButtonBase } from '@mui/material';
import CardTitle from '../components/CardTitle'
import { Close, ContactPageRounded, InfoRounded, PersonRounded, WorkRounded, EmojiEventsRounded, WebRounded, BadgeRounded, FileDownloadOffRounded, ConstructionRounded } from '@mui/icons-material'
import InfoBox from '../components/InfoBox'
import titleHelper from '../functions/helpers'
import PageHeader from '../components/PageHeader'
import { useTheme } from '@mui/material/styles';

function About() {
    const theme = useTheme();

    const [open, setOpen] = useState(false);
    const [activePage, setActivePage] = useState(2);
    titleHelper("About Me")

    const handleOpen = () => {
        setOpen(true);
    };

    const handleClose = (e) => {
        setOpen(false);
    };

    const handleTabChange = (event, newValue) => {
        setActivePage(newValue);
    };

    useEffect(() => {

    }, []);

    return (
        <>
            <PageHeader icon={ContactPageRounded} title="About Me" navTitle="About Me" />
            <Container maxWidth="xl" sx={{ mt: "1rem" }}>
                <Grid2 container spacing={2}>
                    <Grid2 size={{ xs: 12, md: 3 }}>
                        <img src="/profile-600.webp" srcSet="/profile-600.webp 600w, /profile-1200.webp 1200w" sizes="(min-width: 900px) 25vw, 100vw" alt="About" width="600" height="799" style={{ width: "100%", height: "auto",  borderRadius: "8px", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }} />
                    </Grid2>
                    <Grid2 size={{ xs: 12, md: 9 }}>
                        <Card variant="outlined">
                            <CardContent>
                                <CardTitle title="Brief Introduction" icon={<PersonRounded />} />
                                <Typography variant="h4" mt={"1rem"} mb={"1rem"} fontWeight={700} sx={{ borderBottom: "3px dashed " + theme.palette.primary.main, width: "fit-content" }}>Joseph Lee</Typography>
                                <Typography variant="body1">
                                    Hello! I'm Joseph Lee, a computer and software enthusiast. I enjoy exploring new technologies and building projects that challenge my skills.
                                </Typography>
                                <Typography variant="body1" mt={"1rem"}>
                                    I am currently pursuing my studies in computer science as well as developing my skills in full-stack web development by working part-time and internships. I have also had the oppertunity to collaborate and lead in various development projects during my academic journey in Nanyang Polytechnic.
                                </Typography>
                            </CardContent>
                        </Card>
                        <Card variant="outlined" sx={{ mt: "1rem" }}>
                            <CardContent>
                                <CardTitle title="Resume" icon={<BadgeRounded />} />
                                <Button variant="contained" startIcon={<ContactPageRounded />} onClick={handleOpen} target="_blank" disabled sx={{ mt: "1rem", width: "100%" }}>
                                    Generate Resume (Coming Soon)
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid2>
                </Grid2>
                <Divider sx={{ my: "1rem", borderColor: theme.palette.primary.main, borderBottom: "3px dashed " + theme.palette.primary.main }} />
                <Card variant="outlined" sx={{ mb: "1rem" }}>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                        <Tabs
                            value={activePage}
                            onChange={handleTabChange}
                            aria-label="About Tabs"
                            variant='scrollable'
                            scrollButtons="auto"
                            // compact tabs for smaller screens
                            sx={{
                                minHeight: 36, // Shrinks the Tabs wrapper height (default is 48px)
                                '& .MuiTab-root': {
                                    minHeight: 36,   // Shrinks individual Tab height
                                    minWidth: 'auto', // Removes default 90px/160px min-width
                                    padding: '4px 12px',
                                    fontSize: '0.8125rem',
                                    textTransform: 'none', // Optional: cleaner look at small sizes
                                }
                            }}
                        >
                            <Tab icon={<WorkRounded />} iconPosition="start" label="Experience" />
                            <Tab icon={<EmojiEventsRounded />} iconPosition="start" label="Awards" />
                            <Tab icon={<WebRounded />} iconPosition="start" label="About Website" />
                            {/* <Tab icon={<CellTowerRounded />} iconPosition="start" label="Broadcast" /> */}
                        </Tabs>
                    </Box>
                    {activePage === 0 && (
                        <Box sx={{ m: 2 }}>
                            <Stack direction={"column"} spacing={'0.5rem'} py={"2rem"} sx={{ justifyContent: "center", alignItems: "center", borderRadius: "10px", border: "1px solid lightgrey" }}>
                                <ConstructionRounded sx={{ height: "32px", width: "32px", color: "grey" }} />
                                <Typography variant="body1" color="grey">Under Development</Typography>
                            </Stack>
                        </Box>
                    )}
                    {activePage === 1 && (
                        <Box sx={{ m: 2 }}>
                            <Stack direction={"column"} spacing={'0.5rem'} py={"2rem"} sx={{ justifyContent: "center", alignItems: "center", borderRadius: "10px", border: "1px solid lightgrey" }}>
                                <ConstructionRounded sx={{ height: "32px", width: "32px", color: "grey" }} />
                                <Typography variant="body1" color="grey">Under Development</Typography>
                            </Stack>
                        </Box>
                    )}
                    {activePage === 2 && (
                        <Grid2 container spacing={2} sx={{ m: 2 }}>
                            <Grid2 size={{ xs: 12, md: 6 }}>
                                <Card>
                                    <CardContent>
                                        <CardTitle title="Version Information" icon={<WebRounded />} />
                                        <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mt: 2 }}>
                                            <ButtonBase onClick={handleOpen}>
                                                <img src="/icon.png" alt="Version Icon" width="64" height="64" />
                                            </ButtonBase>
                                            <Typography variant="body2">Version: 1.0.0<br />(New React Version)</Typography>
                                        </Stack>
                                    </CardContent>
                                </Card>
                            </Grid2>
                            <Grid2 size={{ xs: 12, md: 6 }}>
                                <Card>
                                    <CardContent>
                                        <CardTitle title="Additional Information" icon={<InfoRounded />} />
                                        <Typography variant="body2" sx={{ mt: 2 }}>
                                            This website is built using React and Material-UI. The backend is powered by Flask.
                                        </Typography>
                                        <Typography variant="h6" sx={{ mt: 2, fontWeight: 'bold', fontSize: '1rem' }}>
                                            Why This Website Was Built
                                        </Typography>
                                        <Typography variant="body2" sx={{ mt: 1 }}>
                                            This website was created to replace the old portfolio website with a more modern web framework (Previous version used PHP). It is designed to be responsive, more cache-friendly, and easier to maintain.<br /><br />Key features include:
                                            <ul>
                                                <li>Dynamic project + category addition and management</li>
                                                <li>Automatic resume generation according to the latest information</li>
                                                <li>Improved caching for better performance as well as automatic image compression</li>
                                                <li>Modern web technologies (React, Material-UI, Flask)</li>
                                                <li>Easy maintenance and scalability</li>
                                            </ul>
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid2>
                        </Grid2>
                    )}
                </Card>
            </Container >
            <Dialog
                open={open}
                onClose={handleClose}
                maxWidth="sm"
                fullWidth
            >
                <DialogTitle>Secret Dialog</DialogTitle>
                <DialogContent>
                    <iframe width="100%" height="315" src="https://www.youtube.com/embed/L9BRsMgYfW8" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
                </DialogContent>
                <DialogActions>
                    <Button startIcon={<Close />} onClick={handleClose}>Close</Button>
                </DialogActions>
            </Dialog>
        </>

    )
}

export default About
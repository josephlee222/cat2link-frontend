import { useState, useEffect, useContext } from 'react';
import { Card, CardContent, Box, TextField, Grid, Typography, Skeleton, Stack, MenuItem, Button } from '@mui/material'
import LoadingButton from '@mui/lab/LoadingButton';
import CardTitle from "../../../components/CardTitle";
import { useSnackbar } from 'notistack'
import { Link, useNavigate, useParams } from 'react-router-dom'
import * as Yup from "yup";
import { useFormik } from 'formik';
import { ArrowBackRounded, Edit, InfoRounded, SaveRounded } from '@mui/icons-material';
import { CategoryContext } from './AdminUsersRoutes';
import ProfilePicture from '../../../components/ProfilePicture';
import titleHelper from '../../../functions/helpers';
import http from '../../../http';
import moment from 'moment';
import { useAuth } from '../../../functions/AuthProvider';

export default function EditUser() {
    const [loading, setLoading] = useState(true);
    const [updateLoading, setUpdateLoading] = useState(false);
    const { enqueueSnackbar } = useSnackbar();
    const navigate = useNavigate();
    const { setActivePage } = useContext(CategoryContext);
    const { id: userId } = useParams();
    const [user, setUser] = useState(null);
    const { user: currentUser, setUser: setCurrentUser } = useAuth();
    titleHelper("Edit User")

    function handleLogout() {
        localStorage.removeItem("token")
        setCurrentUser(null)
        enqueueSnackbar("You need to login again because your permissions has changed", { variant: "warning" })
        navigate("/")
    }

    const handleGetUser = async () => {
        try {
            const res = await http.get("/admin/users/" + userId)
            const data = res.data.user
            setUser(data)

            formik.setValues({
                name: data.name,
                role: data.role
            })
            setLoading(false)
        } catch (err) {
            console.log(err)
            enqueueSnackbar("Failed to load users", { variant: "error" })
        }
    }

    const formik = useFormik({
        initialValues: {
            name: "",
            role: ""
        },
        validationSchema: Yup.object({
            name: Yup.string().required("Name is required"),
            role: Yup.string().optional().nullable()
        }),
        onSubmit: async (data) => {
            setUpdateLoading(true);
            data.name = data.name.trim();

            try {
                await http.put("/admin/users/" + userId, data)
                enqueueSnackbar("User updated successfully!", { variant: "success" });
                navigate("/staff/users")
                setUpdateLoading(false);
            } catch (err) {
                console.log(err)
                var message = err.response?.data?.message || err.response?.data?.Message || err.message
                enqueueSnackbar("Unable to update user! " + message, { variant: "error" });
                setUpdateLoading(false);
            }
        }
    })

    useEffect(() => {
        setActivePage(0);
        handleGetUser();
    }, [])

    return (
        <>
            <Box sx={{ marginY: "1rem" }}>
                <Card>
                    <CardContent>
                        <CardTitle title="User Information" icon={<InfoRounded />} />
                        <Box mt={3}>
                            {loading && <Stack direction={"row"} alignItems={"center"}>
                                <Skeleton variant="circular" width={"72px"} height={"72px"} />
                                <Stack sx={{ width: "250px" }} spacing={1} marginLeft={"1rem"}>
                                    <Skeleton variant="text" width={"100%"} height={35} animation="wave" />
                                    <Skeleton variant="text" width={"100%"} height={18} animation="wave" />
                                </Stack>
                            </Stack>}
                            {!loading && <Stack direction={"row"} alignItems={"center"}>
                                <ProfilePicture user={user} sx={{ width: "72px", height: "72px" }} />
                                <Stack sx={{ width: "100%" }} spacing={.5} marginLeft={"1rem"}>
                                    <Typography variant={"h5"} fontWeight={700}>{user?.name}</Typography>
                                    <Typography variant={"body1"}>{user?.email}</Typography>
                                </Stack>
                            </Stack>}
                        </Box>
                    </CardContent>
                </Card>
                <Box component="form" mt={"1rem"}>
                    <Card>
                        <CardContent>
                            <CardTitle title="Edit User Information" icon={<Edit />} />
                            <Box mt={3}>
                                <Grid container spacing={2}>
                                    <Grid item xs={12} md={6}>
                                        <TextField
                                            fullWidth
                                            id="name"
                                            name="name"
                                            label="Name"
                                            value={formik.values.name}
                                            onChange={formik.handleChange}
                                            error={formik.touched.name && Boolean(formik.errors.name)}
                                            helperText={formik.touched.name && formik.errors.name}
                                        />
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        {/* Select for user group permissions */}
                                        <TextField
                                            select
                                            fullWidth
                                            id="role"
                                            name="role"
                                            label="Role"
                                            value={formik.values.role}
                                            onChange={formik.handleChange}
                                            error={formik.touched.role && Boolean(formik.errors.role)}
                                            helperText={formik.touched.role && formik.errors.role}
                                        >
                                            <MenuItem value="user">Regular User</MenuItem>
                                            {/* <MenuItem value="farmer">Farmer</MenuItem>
                                            <MenuItem value="farmManager">Farm Manager</MenuItem> */}
                                            <MenuItem value="admin">Admin</MenuItem>
                                        </TextField>
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <Button
                                            variant="secondary"
                                            color="primary"
                                            type="submit"
                                            loadingPosition="start"
                                            startIcon={<ArrowBackRounded />}
                                            LinkComponent={Link}
                                            to="/staff/users"
                                            fullWidth
                                        >
                                            Back
                                        </Button>
                                    </Grid>
                                    <Grid item xs={12} md={6}>
                                        <LoadingButton
                                            variant="contained"
                                            color="primary"
                                            type="submit"
                                            loading={loading || updateLoading}
                                            loadingPosition="start"
                                            startIcon={<SaveRounded />}
                                            onClick={formik.handleSubmit}
                                            fullWidth
                                        >
                                            Save Changes
                                        </LoadingButton>
                                    </Grid>
                                </Grid>
                            </Box>
                        </CardContent>
                    </Card>
                </Box>
            </Box>
        </>
    )
}
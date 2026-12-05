import { useState, useEffect, useContext } from 'react';
import { Card, CardContent, Box, TextField, Grid2, Alert, MenuItem } from '@mui/material';
import LoadingButton from '@mui/material/Button';

import AddIcon from '@mui/icons-material/Add';
import CardTitle from "../../../components/CardTitle";
import http from '../../../http'
import { useSnackbar } from 'notistack'
import { useNavigate } from 'react-router-dom';
import * as Yup from "yup";
import { useFormik } from 'formik';
import { PersonAddRounded } from '@mui/icons-material';
import { CategoryContext } from './AdminUsersRoutes';
import titleHelper from '../../../functions/helpers';

function CreateUser() {

    const [loading, setLoading] = useState(false);
    const { enqueueSnackbar } = useSnackbar();
    const navigate = useNavigate();
    const { setActivePage } = useContext(CategoryContext);
    titleHelper("Create User")

    const formik = useFormik({
        initialValues: {
            username: "",
            role: "user",
            email: "",
            name: "",
            password: ""
        },
        validationSchema: Yup.object({
            email: Yup.string().email("Invalid email address").required("Email is required"),
            username: Yup.string().required("Username is required"),
            role: Yup.string().required("User role is required"),
            name: Yup.string().required("Name is required"),
            password: Yup.string().required("Password is required"),
        }),
        onSubmit: async (data) => {
            setLoading(true);
            data.email = data.email.trim();
            data.name = data.name.trim();
            data.username = data.username.trim();

            try {
                await http.post("/admin/users/", data)
                
                enqueueSnackbar("User created successfully! New user can now log in.", { variant: "success" });
                navigate("/staff/users")
                setLoading(false);
            } catch (err) {
                var message = err.response?.data?.message || err.response?.data?.Message || err.message
                enqueueSnackbar("Unable to create user! " + message, { variant: "error" });
                setLoading(false);
            }



            // http.post("/Admin/User", data).then((res) => {
            //     if (res.status === 200) {
            //         enqueueSnackbar("User created successfully! Invitation E-mail has been sent to the user.", { variant: "success" });
            //         navigate("/admin/users")
            //     } else {
            //         enqueueSnackbar("User creation failed!.", { variant: "error" });
            //         setLoading(false);
            //     }
            // }).catch((err) => {
            //     enqueueSnackbar("User creation failed! " + err.response.data.error, { variant: "error" });
            //     setLoading(false);
            // })
        }
    })

    useEffect(() => {
        setActivePage(1);
    })

    return (
        <>
            <Box sx={{ marginY: "1rem" }}>
                <Card>

                    <CardContent>
                        <CardTitle title="Create User" icon={<PersonAddRounded />} />
                        <Box component="form" mt={3}>

                            <Grid2 container spacing={2}>
                                <Grid2 size={{ xs: 12 }}>
                                    <TextField
                                        fullWidth
                                        id="name"
                                        name="name"
                                        label="Name"
                                        variant="outlined"
                                        value={formik.values.name}
                                        onChange={formik.handleChange}
                                        error={formik.touched.name && Boolean(formik.errors.name)}
                                        helperText={formik.touched.name && formik.errors.name}
                                    />
                                </Grid2>
                                <Grid2 size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        id="username"
                                        name="username"
                                        label="Username"
                                        variant="outlined"
                                        value={formik.values.username}
                                        onChange={formik.handleChange}
                                        error={formik.touched.username && Boolean(formik.errors.username)}
                                        helperText={formik.touched.username && formik.errors.username}
                                    />
                                </Grid2>
                                <Grid2 size={{ xs: 12, md: 6 }}>
                                    {/* Select for user role permissions */}
                                    <TextField
                                        select
                                        fullWidth
                                        id="role"
                                        name="role"
                                        label="User Group"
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
                                </Grid2>
                                <Grid2 size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        id="password"
                                        name="password"
                                        label="Password"
                                        type="password"
                                        variant="outlined"
                                        value={formik.values.password}
                                        onChange={formik.handleChange}
                                        error={formik.touched.password && Boolean(formik.errors.password)}
                                        helperText={formik.touched.password && formik.errors.password}
                                    />
                                </Grid2>
                                <Grid2 size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        fullWidth
                                        id="email"
                                        name="email"
                                        label="E-mail Address"
                                        variant="outlined"
                                        value={formik.values.email}
                                        onChange={formik.handleChange}
                                        error={formik.touched.email && Boolean(formik.errors.email)}
                                        helperText={formik.touched.email && formik.errors.email}
                                    />
                                </Grid2>
                                
                            </Grid2>
                            <Alert severity="warning" sx={{ my: "1rem" }}>E-mail address and username must be unique and cannot be changed after creation.</Alert>
                            <LoadingButton
                                variant="contained"
                                color="primary"
                                type="submit"
                                loading={loading}
                                loadingPosition="start"
                                startIcon={<AddIcon />}
                                onClick={formik.handleSubmit}
                                fullWidth
                            >
                                Create User
                            </LoadingButton>
                        </Box>

                    </CardContent>
                </Card>
            </Box>
        </>
    )
}

export default CreateUser
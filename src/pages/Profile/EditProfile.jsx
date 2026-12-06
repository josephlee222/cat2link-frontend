import { useContext, useEffect, useState } from "react";
import { Box, Card, CardContent, Grid2, Typography, TextField } from "@mui/material";
import {  } from "../../App";
import { ProfileContext } from "./ProfileRoutes";
import CardTitle from "../../components/CardTitle";
import { EditRounded, LockResetRounded } from "@mui/icons-material";
import { useFormik } from "formik";
import * as Yup from "yup";
import LoadingButton from "@mui/material/Button";
import {  } from "notistack";
import {  } from "react-router-dom";
import useTitle, { toDateInputValue } from "../../functions/helpers";
import { useAuth } from "../../functions/AuthProvider";

export default function EditProfile() {
    const { user } = useAuth();
    const { setActivePage } = useContext(ProfileContext);
    const [editProfileloading, setEditProfileLoading] = useState(false);

    useEffect(() => {
        setActivePage(0);
    }, [setActivePage])

    useTitle("Edit Profile");

    useEffect(() => {
        if (user) {
            editUserFormik.setFieldValue("name", user.name ? user.name : "");
            editUserFormik.setFieldValue("phoneNumber", user.phone_number ? user.phone_number : "");
            editUserFormik.setFieldValue("birthdate", user.birthdate ? toDateInputValue(user.birthdate) : "");
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps -- editUserFormik is recreated every render; run only when the listed values change
    }, [user])

    const editUserFormik = useFormik({
        initialValues: {
            "name": "",
            "phoneNumber": "",
            "birthdate": "",
        },
        validationSchema: Yup.object({
            name: Yup.string().required("Name is required"),
            phoneNumber: Yup.string().optional().nullable().matches(/^(?:[+\d].*\d|\d)$/, "Phone number must start with + or 00 and contain only numbers and spaces"),
            birthdate: Yup.date().optional().nullable(),
        }),
        onSubmit: (data) => {
            setEditProfileLoading(true);
            data.name = data.name.trim();
            data.phoneNumber = data.phoneNumber.trim();
            data.birthdate = data.birthdate.trim();
            
        }
    })

    const changePasswordFormik = useFormik({
        initialValues: {
            "password": "",
            "newPassword": "",
            "confirmPassword": "",
        },
        validationSchema: Yup.object({
            password: Yup.string().required("Current password is required"),
            newPassword: Yup.string().required("New password is required"),
            confirmPassword: Yup.string().required("Confirm Password is required").oneOf([Yup.ref('newPassword'), null], 'Passwords must match')
        }),
        onSubmit: () => {
            setEditProfileLoading(true);
        }
    })

    return (

        <>
            <Card sx={{ mt: "1rem" }}>
                <CardContent>
                    <CardTitle title="Edit Profile" icon={<EditRounded />} />
                    <Typography variant="body1" mt={"1rem"}>Edit basic profile information here.</Typography>
                    <Box component='form' sx={{ mt: "1rem" }}>
                        <Grid2 container spacing={2}>
                            <Grid2 size={{ xs: 12 }}>
                                <TextField
                                    fullWidth
                                    id="name"
                                    name="name"
                                    label="Name"
                                    value={editUserFormik.values.name}
                                    onChange={editUserFormik.handleChange}
                                    error={editUserFormik.touched.name && Boolean(editUserFormik.errors.name)}
                                    helperText={editUserFormik.touched.name && editUserFormik.errors.name}
                                />
                            </Grid2>
                            <Grid2 size={{ xs: 12, md: 6 }}>
                                <TextField
                                    fullWidth
                                    id="phoneNumber"
                                    name="phoneNumber"
                                    label="Phone Number"
                                    value={editUserFormik.values.phoneNumber}
                                    onChange={editUserFormik.handleChange}
                                    error={editUserFormik.touched.phoneNumber && Boolean(editUserFormik.errors.phoneNumber)}
                                    helperText={editUserFormik.touched.phoneNumber && editUserFormik.errors.phoneNumber}
                                />
                            </Grid2>
                            <Grid2 size={{ xs: 12, md: 6 }}>
                                <TextField
                                    fullWidth
                                    id="birthdate"
                                    name="birthdate"
                                    label="Birthdate"
                                    InputLabelProps={{ shrink: true }}
                                    type="date"
                                    value={editUserFormik.values.birthdate}
                                    onChange={editUserFormik.handleChange}
                                    error={editUserFormik.touched.birthdate && Boolean(editUserFormik.errors.birthdate)}
                                    helperText={editUserFormik.touched.birthdate && editUserFormik.errors.birthdate}
                                />
                            </Grid2>
                        </Grid2>
                        <LoadingButton
                            fullWidth
                            variant="contained"
                            sx={{ mt: "1rem" }}
                            onClick={editUserFormik.handleSubmit}
                            loading={editProfileloading}
                            loadingPosition="start"
                            startIcon={<EditRounded />}
                        >
                            Update Profile
                        </LoadingButton>
                    </Box>
                </CardContent>
            </Card>
            <Card sx={{ mt: "1rem" }}>
                <CardContent>
                    <CardTitle title="Change Password" icon={<LockResetRounded />} />
                    <Typography variant="body1" mt={"1rem"}>Change your password here.</Typography>
                    <Box component='form' sx={{ mt: "1rem" }}>
                        <Grid2 container spacing={2}>
                            <Grid2 size={{ xs: 12 }}>
                                <TextField
                                    fullWidth
                                    id="password"
                                    name="password"
                                    label="Current Password"
                                    type="password"
                                    value={changePasswordFormik.values.password}
                                    onChange={changePasswordFormik.handleChange}
                                    error={changePasswordFormik.touched.password && Boolean(changePasswordFormik.errors.password)}
                                    helperText={changePasswordFormik.touched.password && changePasswordFormik.errors.password}
                                />
                            </Grid2>
                            <Grid2 size={{ xs: 12, md: 6 }}>
                                <TextField
                                    fullWidth
                                    id="newPassword"
                                    name="newPassword"
                                    label="New Password"
                                    type="password"
                                    value={changePasswordFormik.values.newPassword}
                                    onChange={changePasswordFormik.handleChange}
                                    error={changePasswordFormik.touched.newPassword && Boolean(changePasswordFormik.errors.newPassword)}
                                    helperText={changePasswordFormik.touched.newPassword && changePasswordFormik.errors.newPassword}
                                />
                            </Grid2>
                            <Grid2 size={{ xs: 12, md: 6 }}>
                                <TextField
                                    fullWidth
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    label="Confirm Password"
                                    type="password"
                                    value={changePasswordFormik.values.confirmPassword}
                                    onChange={changePasswordFormik.handleChange}
                                    error={changePasswordFormik.touched.confirmPassword && Boolean(changePasswordFormik.errors.confirmPassword)}
                                    helperText={changePasswordFormik.touched.confirmPassword && changePasswordFormik.errors.confirmPassword}
                                />
                            </Grid2>
                        </Grid2>
                        <LoadingButton
                            fullWidth
                            variant="contained"
                            sx={{ mt: "1rem" }}
                            onClick={changePasswordFormik.handleSubmit}
                            loading={editProfileloading}
                            loadingPosition="start"
                            startIcon={<EditRounded />}
                        >
                            Change Password
                        </LoadingButton>
                    </Box>
                </CardContent>
            </Card>
        </>
    )

}
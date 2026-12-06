import { useContext, useEffect } from "react";
import { Card, CardContent, Grid2 } from "@mui/material";

import { ProfileContext } from "./ProfileRoutes";
import CardTitle from "../../components/CardTitle";
import { PersonRounded } from "@mui/icons-material";
import InfoBox from "../../components/InfoBox";
import {  } from "notistack";
import useTitle from "../../functions/helpers";
import { useAuth } from "../../functions/AuthProvider";


export default function ViewProfile() {
    const { user } = useAuth();
    const { setActivePage } = useContext(ProfileContext);

    useEffect(() => {
        setActivePage(1);
    }, [setActivePage])

    useTitle("View Profile");

    return (

        <>
            <Card sx={{ mt: "1rem" }}>
                <CardContent>
                    <CardTitle title="Profile Information" icon={<PersonRounded />} />
                    <Grid2 container mt=".5rem" spacing={2}>
                        <Grid2 size={{ xs: 12, md: 6 }}>
                            <InfoBox loading={!user} title="Name" value={user && user.name} />
                        </Grid2>
                        <Grid2 size={{ xs: 12, md: 6 }}>
                            <InfoBox loading={!user} title="Email Address" value={user && (user.email ? user.email : "Not Provided")} />
                        </Grid2>
                    </Grid2>
                </CardContent>
            </Card>
        </>
    )

}
import { useEffect, useState, useContext } from 'react';
import { Button, Dialog, DialogContent, DialogContentText, DialogTitle, DialogActions, Box, Card, CardContent } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { DataGrid, GridActionsCellItem, GridToolbarExport } from '@mui/x-data-grid';

import { useNavigate } from 'react-router-dom';
import http from '../../../http';
import EditIcon from '@mui/icons-material/Edit';

import DeleteIcon from '@mui/icons-material/Delete';

import CloseIcon from '@mui/icons-material/Close';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import { CategoryContext } from './AdminUsersRoutes';
import CardTitle from '../../../components/CardTitle';
import { Person } from '@mui/icons-material';
import titleHelper from '../../../functions/helpers';
import { enqueueSnackbar } from 'notistack';

function getChipProps(params) {
    return {
        label: params.value,
    };
}

function ViewUsers() {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [deactivateLoading, setDeactivateLoading] = useState(null)
    const [deactivateUserDialog, setDeactivateUserDialog] = useState(false)
    const [deactivateUser, setDeactivateUser] = useState(null)
    const navigate = useNavigate()
    const { setActivePage } = useContext(CategoryContext);
    titleHelper("View Users")

    const columns = [
        { field: 'id', headerName: 'User ID', width: 100 },
        { field: 'username', headerName: 'Username', width: 200 },
        { field: 'name', headerName: 'Name', width: 200 },
        { field: 'email', headerName: 'E-mail Address', flex: 1, minWidth: 250 },
        { field: 'role', headerName: 'Role', width: 150 },
        {
            field: 'actions', type: 'actions', width: 120, getActions: (params) => [
                <GridActionsCellItem
                    icon={<EditIcon />}
                    label="Edit User"
                    onClick={() => {
                        navigate("/staff/users/edit/" + params.row.id)
                    }}
                />,
                <GridActionsCellItem
                    icon={<DeleteIcon />}
                    label="Delete User"
                    onClick={() => {
                        setDeactivateUser(params.row)
                        handleDeactivateUserDialogOpen()
                    }}
                />,
                <GridActionsCellItem
                    icon={<EmailIcon />}
                    label="Send E-mail"
                    href={"mailto:" + params.row.email}
                />
            ]
        },
    ];

    const handleDeactivateUserDialogClose = () => {
        setDeactivateUserDialog(false)
    }

    const handleDeactivateUserDialogOpen = () => {
        setDeactivateUserDialog(true)
    }

    const handleDeactivateUser = () => {
        setDeactivateLoading(true)
        http.delete("/admin/users/" + deactivateUser.id).then((res) => {
            if (res.status === 200) {
                setDeactivateLoading(false)
                setDeactivateUserDialog(false)
                enqueueSnackbar("User deleted successfully", { variant: "success" });
                handleGetUsers()
            }
        }).catch((err) => {
            console.log(err)
            enqueueSnackbar("Failed to delete user", { variant: "error" })
            setDeactivateLoading(false)
        })
    }

    const handleGetUsers = async () => {
        try {
            const res = await http.get("/admin/users/")
            setUsers(res.data.users)
            setLoading(false)
        } catch (err) {
            console.log(err)
            enqueueSnackbar("Failed to load users", { variant: "error" })
        }
    }

    const customToolbar = () => {
        return (
            <GridToolbarExport />
        );
    }

    useEffect(() => {
        setActivePage(0);
        handleGetUsers()
    }, [])

    titleHelper("View Users")
    return (
        <>
            <Box sx={{ marginY: "1rem" }}>
                <Card>
                    <CardContent>
                        <CardTitle title="User List" icon={<Person />} />
                        <DataGrid
                            rows={users}
                            columns={columns}
                            pageSize={10}
                            loading={loading}
                            autoHeight
                            slots={{ toolbar: customToolbar }}
                            sx={{ mt: "1rem" }}
                        />
                    </CardContent>
                </Card>

            </Box>
            <Dialog open={deactivateUserDialog} onClose={handleDeactivateUserDialogClose}>
                <DialogTitle>Delete User</DialogTitle>
                <DialogContent sx={{ paddingTop: 0 }}>
                    <DialogContentText>
                        Are you sure you want to delete this user?
                        <br />
                        User Details:
                        <ul>
                            <li>Username: {deactivateUser?.username}</li>
                            <li>Name: {deactivateUser?.name}</li>
                            <li>E-mail Address: {deactivateUser?.email}</li>
                        </ul>
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleDeactivateUserDialogClose} startIcon={<CloseIcon />}>Cancel</Button>
                    <LoadingButton type="submit" loadingPosition="start" loading={deactivateLoading} variant="text" color="error" startIcon={<DeleteIcon />} onClick={handleDeactivateUser}>Delete</LoadingButton>
                </DialogActions>
            </Dialog>
        </>
    )
}

export default ViewUsers
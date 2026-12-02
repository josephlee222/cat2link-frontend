import { useEffect, useState, useContext } from 'react';
import { Button, Dialog, DialogContent, DialogContentText, DialogTitle, DialogActions, Box, Typography, Divider, TextField } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton/LoadingButton';
import { DataGrid, GridActionsCellItem } from '@mui/x-data-grid';
import http from '../../../http';
import DeleteIcon from '@mui/icons-material/Delete';
import CloseIcon from '@mui/icons-material/Close';
import { AddRounded, RefreshRounded, EditRounded } from '@mui/icons-material';
import titleHelper from '../../../functions/helpers';
import { enqueueSnackbar } from 'notistack';
import { CategoryContext } from './CategoryRoutes';
import { useFormik } from 'formik';
import * as yup from 'yup';

function ViewCategories() {

    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)
    const [deleteLoading, setDeleteLoading] = useState(null)
    const [deleteItemDialog, setDeleteItemDialog] = useState(false)
    const [createDialogOpen, setCreateDialogOpen] = useState(false)
    const [createLoading, setCreateLoading] = useState(false)
    const [editLoading, setEditLoading] = useState(false)
    const [editDialogOpen, setEditDialogOpen] = useState(false)
    const [editItem, setEditItem] = useState(null)
    const [deleteItem, setDeleteItem] = useState(null)
    const { setActivePage } = useContext(CategoryContext)
    titleHelper("Manage Categories")

    const columns = [
        { field: 'name', headerName: 'Category Name', width: 200, flex: 1 },
        { field: 'projects_count', headerName: 'Number of Projects', width: 200 },
        {
            field: 'actions', headerName: "Actions", type: 'actions', width: 80, getActions: (params) => [
                <GridActionsCellItem
                    icon={<EditRounded />}
                    label="Edit Category"
                    onClick={() => {
                        handleEditOpen(params.row)
                    }}
                />,
                <GridActionsCellItem
                    icon={<DeleteIcon />}
                    label="Delete Category"
                    onClick={() => {
                        setDeleteItem(params.row)
                        handleDeleteItemOpen()
                    }}
                />
            ]
        },
    ];

    const createItemFormik = useFormik({
        initialValues: {
            name: ""
        },
        validationSchema: yup.object({
            name: yup.string().required("Category name is required")
        }),
        onSubmit: async (values) => {
            setCreateLoading(true)
            try {
                const res = await http.post("/admin/categories/", values)
                enqueueSnackbar("Category created successfully", { variant: "success" })
                setCreateLoading(false)
                createItemFormik.resetForm()
                handleNewClose()
                handleGetCategories()
            } catch (err) {
                enqueueSnackbar("Failed to create category", { variant: "error" })
                setCreateLoading(false)
            }
        }
    })

    const editItemFormik = useFormik({
        initialValues: {
            name: ""
        },
        validationSchema: yup.object({
            name: yup.string().required("Category name is required")
        }),
        onSubmit: async (values) => {
            setEditLoading(true)
            try {
                const res = await http.put("/admin/categories/" + editItem.id, values)
                enqueueSnackbar("Category updated successfully", { variant: "success" })
                setEditLoading(false)
                editItemFormik.resetForm()
                handleEditClose()
                handleGetCategories()
            } catch (err) {
                enqueueSnackbar("Failed to update category", { variant: "error" })
                setEditLoading(false)
            }
        }
    })

    const handleEditClose = () => {
        setEditDialogOpen(false)
    }

    const handleEditOpen = (item) => {
        setEditItem(item)
        editItemFormik.setValues({ name: item.name })
        setEditDialogOpen(true)
    }


    const handleDeleteItemClose = () => {
        setDeleteItemDialog(false)
    }

    const handleDeleteItemOpen = () => {
        setDeleteItemDialog(true)
    }

    const handleNewClose = () => {
        setCreateDialogOpen(false)
    }

    const handleNewOpen = () => {
        handleGetCategories()
        setCreateDialogOpen(true)
    }

    const handleOnDelete = () => {
        handleGetCategories()
    }

    const handleDeleteItem = async () => {
        setDeleteLoading(true)
        try {
            await http.delete("/admin/categories/" + deleteItem.id)
            enqueueSnackbar("Category deleted successfully", { variant: "success" })
            setDeleteLoading(false)
            handleDeleteItemClose()
            handleGetCategories()
        } catch (err) {
            enqueueSnackbar("Failed to delete category", { variant: "error" })
            setDeleteLoading(false)
        }
    }

    const handleGetCategories = async () => {
        setLoading(true)
        http.get("/admin/categories/").then((res) => {
            if (res.status === 200) {
                var result = res.data
                setCategories(result)
                setLoading(false)
            }
        }).catch((err) => {
            enqueueSnackbar("Failed to load categories! " + err.response.data.message, { variant: "error" });
            setLoading(false)
        }
        )
    }

    useEffect(() => {
        handleGetCategories()
        setActivePage(0)
    }, [])

    return (
        <>
            <Box sx={{ marginY: "1rem" }}>
                <Box display={{ xs: "none", md: "block" }}>
                    <Typography variant="h4" my={"2rem"} fontWeight={700}>Manage Categories</Typography>
                    <Divider sx={{ mb: "1rem" }} />
                </Box>
                <Box display={"flex"}>
                    <Button variant="contained" startIcon={<AddRounded />} onClick={handleNewOpen}>New...</Button>
                    <LoadingButton loadingPosition='start' variant="outlined" startIcon={<RefreshRounded />} onClick={handleGetCategories} loading={loading} sx={{ ml: "1rem" }}>Refresh</LoadingButton>
                </Box>
                <DataGrid
                    rows={categories}
                    columns={columns}
                    pageSize={10}
                    loading={loading}
                    autoHeight
                    sx={{ mt: "1rem" }}
                />
            </Box>
            <Dialog open={deleteItemDialog} onClose={handleDeleteItemClose}>
                <DialogTitle>Delete Category</DialogTitle>
                <DialogContent sx={{ paddingTop: 0 }}>
                    <DialogContentText>
                        Are you sure you want to delete the category?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleDeleteItemClose} startIcon={<CloseIcon />}>Cancel</Button>
                    <LoadingButton type="submit" loadingPosition="start" loading={deleteLoading} variant="text" color="error" startIcon={<DeleteIcon />} onClick={handleDeleteItem}>Delete</LoadingButton>
                </DialogActions>
            </Dialog>
            <Dialog open={createDialogOpen} onClose={handleNewClose} fullWidth maxWidth="sm">
                <DialogTitle>Create Category</DialogTitle>
                <DialogContent sx={{ paddingTop: 0 }}>
                    <DialogContentText>
                        Enter the name for the new category.
                    </DialogContentText>
                    <form onSubmit={createItemFormik.handleSubmit} id="create-category-form">
                        <TextField
                            fullWidth
                            id="name"
                            name="name"
                            label="Category Name"
                            value={createItemFormik.values.name}
                            onChange={createItemFormik.handleChange}
                            error={createItemFormik.touched.name && Boolean(createItemFormik.errors.name)}
                            helperText={createItemFormik.touched.name && createItemFormik.errors.name}
                            sx={{ mt: 2 }}
                            variant="standard"
                        />
                    </form>
                </DialogContent>
                <DialogActions>
                    <Button color="error" onClick={handleNewClose} startIcon={<CloseIcon />}>Cancel</Button>
                    <LoadingButton type="submit" form="create-category-form" loadingPosition="start" loading={createLoading} variant="text" color="primary" startIcon={<AddRounded />} onClick={createItemFormik.handleSubmit}>Create</LoadingButton>
                </DialogActions>
            </Dialog>
            <Dialog open={editDialogOpen} onClose={handleEditClose} fullWidth maxWidth="sm">
                <DialogTitle>Edit Category</DialogTitle>
                <DialogContent sx={{ paddingTop: 0 }}>
                    <DialogContentText>
                        Update the name for the category.
                    </DialogContentText>
                    <form onSubmit={editItemFormik.handleSubmit} id="edit-category-form">
                        <TextField
                            fullWidth
                            id="name"
                            name="name"
                            label="Category Name"
                            value={editItemFormik.values.name}
                            onChange={editItemFormik.handleChange}
                            error={editItemFormik.touched.name && Boolean(editItemFormik.errors.name)}
                            helperText={editItemFormik.touched.name && editItemFormik.errors.name}
                            sx={{ mt: 2 }}
                            variant="standard"
                        />
                    </form>
                </DialogContent>
                <DialogActions>
                    <Button color="error" onClick={handleEditClose} startIcon={<CloseIcon />}>Cancel</Button>
                    <LoadingButton type="submit" form="edit-category-form" loadingPosition="start" loading={editLoading} variant="text" color="primary" startIcon={<EditRounded />} onClick={editItemFormik.handleSubmit}>Update</LoadingButton>
                </DialogActions>
            </Dialog>

        </>
    )
}

export default ViewCategories
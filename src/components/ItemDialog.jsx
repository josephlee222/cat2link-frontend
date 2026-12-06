import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Typography, Stack, IconButton, Button, Divider, Box, CircularProgress, Dialog, AppBar, Toolbar, useMediaQuery, useTheme, DialogContent, Chip, Grid2, TextField, MenuItem, Alert, Card, CardContent, CardMedia, DialogContentText, DialogActions, DialogTitle, ImageList, ImageListItem, ImageListItemBar, ToggleButtonGroup, ToggleButton, ButtonBase } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';
import { WarningRounded, CloseRounded, FileDownloadOffRounded, PersonRounded, EditRounded, RefreshRounded, SaveRounded, EditOffRounded, InsertDriveFileRounded, DownloadRounded, DeleteRounded, CategoryRounded, StarBorderRounded, StarRounded, VisibilityRounded, OpenInNewRounded } from '@mui/icons-material';
import UserInfoPopover from './UserInfoPopover';
import { useFormik } from 'formik';
import * as Yup from "yup";
import LoadingButton from '@mui/material/Button';
import { enqueueSnackbar } from 'notistack';
import http from '../http'

// Heavy dependencies are loaded only when the dialog actually renders them.
const MarkdownViewer = lazy(() => import('./MarkdownViewer').then((m) => ({ default: m.MarkdownViewer })));
const FilePondUploader = lazy(() => import('./FilePondUploader'));

export default function ItemDialog(props) {
    const [project, setProject] = useState(null)
    const [loading, setLoading] = useState(true)
    const [attachments, setAttachments] = useState([])
    const [attachmentLoading, setAttachmentLoading] = useState(true)
    const [attachmentError, setAttachmentError] = useState(false)
    const [error, setError] = useState(false)
    const [UserInfoPopoverOpen, setUserInfoPopoverOpen] = useState(false)
    const [UserInfoPopoverAnchorEl, setUserInfoPopoverAnchorEl] = useState(null)
    const [UserInfoPopoverUserId, setUserInfoPopoverUserId] = useState(null)
    const [TaskPopoverOpen, setTaskPopoverOpen] = useState(false)
    const [TaskPopoverAnchorEl, setTaskPopoverAnchorEl] = useState(null)
    const [editLoading, setEditLoading] = useState(false)
    const [editMode, setEditMode] = useState(false)
    const [deleteAttachment, setDeleteAttachment] = useState(null)
    const [deleteAttachmentOpen, setDeleteAttachmentOpen] = useState(false)
    const [deleteAttachmentLoading, setDeleteAttachmentLoading] = useState(false)
    const [category, setCategory] = useState([])
    const [filepondUrl, setFilepondUrl] = useState(null)
    const [filepondToken, setFilepondToken] = useState(null)
    const [newItemFiles, setNewItemFiles] = useState([])
    const [preview, setPreview] = useState("edit")
    const filepondRef = useRef(null)
    const theme = useTheme()

    const isXs = useMediaQuery(theme.breakpoints.only('xs'));

    const api_url = import.meta.env.VITE_API_URL

    const getCols = () => {
        if (isXs) return 2;
        return 3;
    }

    const editFormik = useFormik({
        initialValues: {
            name: "",
            description: "",
            category_id: 1,
            year: 0,
            short_description: "",
            url: ""
        },
        validationSchema: Yup.object({
            name: Yup.string().required("Item name is required"),
            year: Yup.number().required("Year is required"),
            category_id: Yup.number().required("Category is required"),
            description: Yup.string().required("Description is required"),
            short_description: Yup.string().required("Short description is required"),
            url: Yup.string().url("Invalid URL")
        }),
        onSubmit: async (values) => {
            if (values.name != project.name || values.description != project.description || values.category_id != project.category_id || values.year != project.year || values.short_description != project.short_description) {
                // Perform update
                setEditLoading(true)

                var data = {
                    name: values.name,
                    description: values.description,
                    category_id: values.category_id,
                    year: values.year,
                    short_description: values.short_description,
                    url: values.url
                }

                try {
                    await http.put("/admin/projects/" + props.itemId, data)
                    setEditLoading(false)
                    setEditMode(false)
                    handleGetProject(props.itemId)
                    enqueueSnackbar("Project updated successfully", { variant: "success" })

                    if (props.onUpdate) {
                        props.onUpdate()
                    }
                } catch (err) {
                    enqueueSnackbar("Failed to update project", { variant: "error" })
                    setEditLoading(false)
                }
            } else {
                setEditMode(false)
            }
        }
    })

    const handleGetProject = async (id) => {
        editMode && setEditMode(false)
        setLoading(true)
        // handleGetAttachments(id)
        setError(false)
        http.get("/projects/" + id).then((res) => {
            if (res.status === 200) {
                var result = res.data
                setProject(result)
                setAttachments(result.media || [])
                editFormik.setValues({
                    name: result.name,
                    description: result.description,
                    category_id: result.category?.id,
                    year: result.year,
                    short_description: result.short_description,
                    url: result.url || "",
                })
                setLoading(false)
                setAttachmentLoading(false)
                setAttachmentError(false)
            }
        }).catch((err) => {
            enqueueSnackbar("Failed to load project! " + err.response.data.message, { variant: "error" });
            setError(true)
            setLoading(false)
        }
        )
    }

    const handleGetAttachments = async (id, seamless = false) => {
        !seamless && setAttachmentLoading(true)
        http.get("/projects/" + id).then((res) => {
            if (res.status === 200) {
                var result = res.data
                setAttachments(result.media || [])
                editFormik.setValues({
                    name: result.name,
                    description: result.description,
                    category_id: result.category?.id,
                    year: result.year,
                    short_description: result.short_description,
                    url: result.url || "",
                })
                setAttachmentLoading(false)
                setAttachmentError(false)
            }
        }).catch((err) => {
            enqueueSnackbar("Failed to load project attachments! " + err.response.data.message, { variant: "error" });
            setAttachmentError(true)
            setAttachmentLoading(false)
        }
        )
    }

    const handleThumbnailChange = async (attachmentId) => {
        try {
            await http.post("/admin/projects/" + props.itemId + "/thumbnail/" + attachmentId)
            enqueueSnackbar("Thumbnail updated", { variant: "success" })
            handleGetAttachments(props.itemId, true)
        } catch (err) {
            enqueueSnackbar("Failed to update thumbnail", { variant: "error" })
        }
    }

    const handlePreview = (event, newPreview) => {
        if (newPreview !== null) {
            setPreview(newPreview)
        }
    }

    const handleShowUserInformation = (e, userId) => {
        setUserInfoPopoverUserId(userId)
        setUserInfoPopoverAnchorEl(e.currentTarget)
        setUserInfoPopoverOpen(true)
    }

    const handleGetCategories = async () => {
        http.get("/categories/").then((res) => {
            if (res.status === 200) {
                var result = res.data
                setCategory(result)
                setLoading(false)
            }
        }).catch((err) => {
            enqueueSnackbar("Failed to load categories! " + err.response.data.message, { variant: "error" });
            setLoading(false)
        }
        )
    }

    const handleOptionsClick = (e) => {
        setTaskPopoverAnchorEl(e.currentTarget)
        setTaskPopoverOpen(true)
    }

    const handleDeleteAttachment = async () => {
        setDeleteAttachmentLoading(true)

        // /admin/items/{id}/attachments/{filename}
        try {
            await http.delete("/admin/projects/" + props.itemId + "/media/" + deleteAttachment.id)
            setDeleteAttachmentLoading(false)
            handleGetAttachments(props.itemId, true)
            handleDeleteAttachmentClose()
            enqueueSnackbar("Attachment deleted", { variant: "success" })
        } catch (err) {
            setDeleteAttachmentLoading(false)
            enqueueSnackbar("Failed to delete attachment", { variant: "error" })
        }
    }

    const handleDeleteAttachmentOpen = (filename) => {
        setDeleteAttachment(filename)
        setDeleteAttachmentOpen(true)
    }

    const handleDeleteAttachmentClose = () => {
        setDeleteAttachmentOpen(false)
    }

    useEffect(() => {
        if (props.open && props.itemId) {
            handleGetProject(props.itemId)
            setFilepondToken("Bearer " + localStorage.getItem("token"))
            setFilepondUrl(import.meta.env.VITE_API_URL + "/admin/projects/" + props.itemId + "/media")
        }
    }, [props.open])

    useEffect(() => {
        if (editMode) {
            handleGetCategories()
        }
    }, [editMode])

    return (
        <>
            <Dialog
                fullScreen={useMediaQuery(theme.breakpoints.down('md'))}
                open={props.open}
                onClose={props.onClose}
                maxWidth="lg"
                fullWidth
            >
                <AppBar sx={{ position: 'relative' }}>
                    <Toolbar>
                        <IconButton
                            edge="start"
                            color="inherit"
                            onClick={props.onClose}
                            aria-label="close"
                        >
                            <CloseRounded />
                        </IconButton>
                        <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">
                            Project Details
                        </Typography>
                        {(project && !loading && !error && !editMode && project.url !== null) && (
                            <Button href={project.url} target="_blank" startIcon={<OpenInNewRounded />} color="inherit">Visit</Button>
                        )}
                        {(project && !loading && !error && !editMode && !props.guestMode) && (
                            <Button onClick={() => setEditMode(true)} startIcon={<EditRounded />} color="inherit">Edit</Button>
                        )}
                        {(project && !loading && !error && editMode) && (
                            <>
                                <LoadingButton
                                    color="inherit"
                                    onClick={editFormik.handleSubmit}
                                    loading={editLoading}
                                    startIcon={<SaveRounded />}
                                    loadingPosition='start'
                                >
                                    Save
                                </LoadingButton>
                                <Button
                                    color="inherit"
                                    onClick={() => setEditMode(false)}
                                    startIcon={<EditOffRounded />}
                                    sx={{ ml: ".5rem" }}
                                >
                                    Cancel
                                </Button>
                            </>
                        )}
                    </Toolbar>
                </AppBar>
                <DialogContent>
                    {loading && (
                        <Stack direction={"column"} spacing={2} my={"3rem"} sx={{ justifyContent: "center", alignItems: "center" }}>
                            <CircularProgress />
                            <Typography variant="body1" color="grey">Loading project details...</Typography>
                        </Stack>
                    )}
                    {(!loading && error) && (
                        <Stack direction={"column"} spacing={2} my={"3rem"} sx={{ justifyContent: "center", alignItems: "center" }}>
                            <WarningRounded sx={{ height: "48px", width: "48px", color: "grey" }} />
                            <Typography variant="body1" color="grey">Failed to get project</Typography>
                            <Button variant="secondary" onClick={() => { handleGetProject(props.projectId) }} startIcon={<RefreshRounded />}>Retry</Button>
                        </Stack>
                    )}
                    {(!loading && !error && project) && (
                        <>
                            {(editMode) && (
                                <Alert severity="info" sx={{ mb: "1rem" }}>You are in edit mode. Make sure to save your changes.</Alert>
                            )}
                            <Grid2 container spacing={2}>
                                <Grid2 size={{ xs: 12, sm: 8, md: 9 }}>
                                    {editMode && (
                                        <>
                                            <Typography variant="body1" fontWeight={700}>Project Name</Typography>
                                            <TextField
                                                fullWidth
                                                id="name"
                                                name="name"
                                                hiddenLabel
                                                value={editFormik.values.name}
                                                onChange={editFormik.handleChange}
                                                error={editFormik.touched.name && Boolean(editFormik.errors.name)}
                                                helperText={editFormik.touched.name && editFormik.errors.name}
                                                sx={{ mb: "0.5rem" }}
                                                size='small'
                                            />
                                        </>
                                    )}
                                    {!editMode && (
                                        <Typography variant="h5" fontWeight={700}>{project.name}</Typography>
                                    )}
                                    {!editMode && (
                                        <Typography fontSize={"0.75rem"} color='grey'>Project Year: {project.year}</Typography>
                                    )}
                                    {editMode && (
                                        <>
                                            <Grid2 container spacing={1}>
                                                <Grid2 size={{ xs: 12, md: 6 }}>
                                                    <Typography variant="body1" fontWeight={700}>Project Year</Typography>
                                                    <TextField
                                                        fullWidth
                                                        id="year"
                                                        name="year"
                                                        hiddenLabel
                                                        value={editFormik.values.year}
                                                        onChange={editFormik.handleChange}
                                                        error={editFormik.touched.year && Boolean(editFormik.errors.year)}
                                                        helperText={editFormik.touched.year && editFormik.errors.year}
                                                        sx={{ mb: "0.5rem" }}
                                                        size='small'
                                                    />
                                                </Grid2>
                                                <Grid2 size={{ xs: 12, md: 6 }}>
                                                    <Typography variant="body1" fontWeight={700}>Project URL</Typography>
                                                    <TextField
                                                        fullWidth
                                                        id="url"
                                                        name="url"
                                                        hiddenLabel
                                                        value={editFormik.values.url}
                                                        onChange={editFormik.handleChange}
                                                        error={editFormik.touched.url && Boolean(editFormik.errors.url)}
                                                        helperText={editFormik.touched.url && editFormik.errors.url}
                                                        sx={{ mb: "0.5rem" }}
                                                        size='small'
                                                    />
                                                </Grid2>
                                            </Grid2>
                                        </>
                                    )}

                                    <Divider sx={{ my: "0.5rem" }} />
                                    <Box mb={"1rem"}>
                                        <Typography variant="body1" fontWeight={700}>About the Project</Typography>
                                        {editMode && (
                                            <>
                                                <TextField
                                                    fullWidth
                                                    multiline
                                                    minRows={2}
                                                    id="short_description"
                                                    name="short_description"
                                                    hiddenLabel
                                                    value={editFormik.values.short_description}
                                                    onChange={editFormik.handleChange}
                                                    error={editFormik.touched.short_description && Boolean(editFormik.errors.short_description)}
                                                    helperText={editFormik.touched.short_description && editFormik.errors.short_description}
                                                    sx={{ mb: "0.5rem" }}
                                                    size='small'
                                                />
                                                {preview === "preview" && (
                                                    <Card variant="outlined" sx={{ mb: "0.5rem" }}>
                                                        <CardContent>
                                                            <Typography variant="caption" color="textSecondary">
                                                                Markdown Preview
                                                            </Typography>
                                                            <Divider sx={{ mt: "0.5rem" }} />
                                                            <Box mt={2}>
                                                                <Suspense fallback={<CircularProgress size={24} />}>
                                                                    <MarkdownViewer content={editFormik.values.description} />
                                                                </Suspense>
                                                            </Box>
                                                        </CardContent>
                                                    </Card>
                                                )}
                                                {preview === "edit" && (
                                                    <TextField
                                                        fullWidth
                                                        multiline
                                                        minRows={5}
                                                        id="description"
                                                        name="description"
                                                        hiddenLabel
                                                        value={editFormik.values.description}
                                                        onChange={editFormik.handleChange}
                                                        error={editFormik.touched.description && Boolean(editFormik.errors.description)}
                                                        helperText={editFormik.touched.description && editFormik.errors.description}
                                                        sx={{ mb: "0.5rem" }}
                                                        size='small'
                                                    />
                                                )}
                                                <Box sx={{ display: "flex", justifyContent: "flex-end", mb: "0.5rem" }}>
                                                    <ToggleButtonGroup
                                                        value={preview}
                                                        exclusive
                                                        onChange={handlePreview}
                                                        aria-label="Markdown preview"
                                                        size="small"
                                                    >
                                                        <ToggleButton value="edit" aria-label="edit">
                                                            <EditRounded />
                                                        </ToggleButton>
                                                        <ToggleButton value="preview" aria-label="preview">
                                                            <VisibilityRounded />
                                                        </ToggleButton>
                                                    </ToggleButtonGroup>
                                                </Box>
                                            </>
                                        )}
                                        {!editMode && (
                                            <Box sx={{ whiteSpace: "pre-wrap", mt: ".5rem" }}>
                                                <Suspense fallback={<CircularProgress size={24} />}>
                                                    <MarkdownViewer content={project.description} />
                                                </Suspense>
                                            </Box>
                                        )}
                                    </Box>
                                    <Box>
                                        <Typography variant="body1" fontWeight={700} mb={"0.5rem"}>Gallery</Typography>
                                        {((!attachments || attachments.length == 0) && !attachmentLoading && !attachmentError) && (
                                            <Stack direction={"column"} spacing={'0.5rem'} py={"2rem"} sx={{ justifyContent: "center", alignItems: "center", borderRadius: "10px", border: "1px solid lightgrey" }}>
                                                <FileDownloadOffRounded sx={{ height: "32px", width: "32px", color: "grey" }} />
                                                <Typography variant="body1" color="grey">No Gallery Items</Typography>
                                            </Stack>
                                        )}
                                        {(!attachmentLoading && attachmentError) && (
                                            <Stack direction={"column"} spacing={'0.5rem'} py={"2rem"} sx={{ justifyContent: "center", alignItems: "center", borderRadius: "10px", border: "1px solid lightgrey" }}>
                                                <WarningRounded sx={{ height: "32px", width: "32px", color: "grey" }} />
                                                <Typography variant="body1" color="grey">Error loading gallery</Typography>
                                                <Button variant="secondary" onClick={() => { handleGetAttachments(props.taskId) }} startIcon={<RefreshRounded />}>Retry</Button>
                                            </Stack>
                                        )}
                                        {attachmentLoading && (
                                            <Stack direction={"column"} spacing={'0.5rem'} py={"2rem"} sx={{ justifyContent: "center", alignItems: "center", borderRadius: "10px", border: "1px solid lightgrey" }}>
                                                <CircularProgress />
                                                <Typography variant="body1" color="grey">Loading gallery...</Typography>
                                            </Stack>
                                        )}
                                        {props.guestMode && (
                                            <ImageList cols={getCols()} gap={8} variant="masonry">
                                                {(attachments && !attachmentLoading) && attachments.map(attachment => (
                                                    <ButtonBase href={api_url + "/projects/media/" + attachment.url} target="_blank">
                                                        <ImageListItem key={attachment.id}>
                                                            <img
                                                                src={api_url + "/projects/media/" + attachment.url}
                                                                alt={attachment.alt_text}
                                                                onError={(e) => { e.target.src = "/unknown.png"; e.target.style.objectFit = "cover"; }}
                                                                style={{ objectFit: "contain", backgroundColor: "lightgrey" }}
                                                            />
                                                            <ImageListItemBar title={attachment.alt_text} position="top" sx={{
                                                                background:
                                                                    'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, ' +
                                                                    'rgba(0,0,0,0.3) 70%, rgba(0,0,0,0) 100%)',
                                                            }} />
                                                        </ImageListItem>
                                                    </ButtonBase>
                                                ))}
                                            </ImageList>
                                        )}
                                        {!props.guestMode && (
                                            <Grid2 container spacing={1} mb={"1rem"}>
                                                {(attachments && !attachmentLoading) && attachments.map(attachment => (
                                                    <Grid2 size={{ xs: 12, md: 6 }}>
                                                        <Card variant='outlined'>
                                                            <CardMedia
                                                                component="img"
                                                                height="150"
                                                                src={api_url + "/projects/media/" + attachment.url}
                                                                onError={(e) => { e.target.src = "/unknown.png"; e.target.style.objectFit = "cover"; }}
                                                                sx={{ backgroundColor: "lightgrey", objectFit: "contain" }}
                                                            />
                                                            <CardContent>
                                                                <Box sx={{ display: "flex", alignItems: "center" }}>
                                                                    <InsertDriveFileRounded sx={{ color: "grey", mr: "0.5rem" }} />
                                                                    <Box overflow={"hidden"}>
                                                                        <Typography variant="body1" fontWeight={700} sx={{ textOverflow: "ellipsis", width: "100%" }} noWrap>
                                                                            {attachment.alt_text}
                                                                        </Typography>
                                                                        <Typography variant="body2">.{attachment.url.split(".").at(-1)} format</Typography>
                                                                    </Box>
                                                                </Box>
                                                                <Stack direction={"row"} spacing={1} mt={"1rem"}>
                                                                    <IconButton color={theme.palette.primary.main} size='small' onClick={() => handleThumbnailChange(attachment.id)}>
                                                                        {attachment.is_thumbnail && <StarRounded />}
                                                                        {!attachment.is_thumbnail && <StarBorderRounded />}
                                                                    </IconButton>
                                                                    <IconButton color={theme.palette.primary.main} size='small' LinkComponent={Link} to={api_url + "/projects/media/" + attachment.url} target="_blank">
                                                                        <DownloadRounded />
                                                                    </IconButton>
                                                                    {!props.guestMode && (
                                                                        <IconButton color={theme.palette.primary.main} size='small' onClick={() => handleDeleteAttachmentOpen(attachment)}>
                                                                            <DeleteRounded />
                                                                        </IconButton>
                                                                    )}
                                                                </Stack>
                                                            </CardContent>
                                                        </Card>
                                                    </Grid2>
                                                )
                                                )}
                                            </Grid2>
                                        )}
                                        {!props.guestMode && (
                                            <Suspense fallback={<CircularProgress size={24} />}>
                                                <FilePondUploader
                                                    ref={filepondRef}
                                                    files={newItemFiles}
                                                    allowMultiple={true}
                                                    maxFiles={20}
                                                    onupdatefiles={(fileItems) => {
                                                        setNewItemFiles(fileItems.map((fileItem) => fileItem.file));
                                                    }}
                                                    onprocessfiles={(error, file) => {
                                                        if (error) {
                                                            enqueueSnackbar("Failed to upload attachments", { variant: "error" })
                                                        } else {
                                                            handleGetAttachments(props.itemId)
                                                            setNewItemFiles([])
                                                            enqueueSnackbar("Attachments uploaded", { variant: "success" })
                                                        }
                                                    }}
                                                    credits={false}
                                                    instantUpload={true}
                                                    allowRevert={false}
                                                    allowProcess={true}
                                                    allowReplace={false}
                                                    allowReorder={true}
                                                    maxParallelUploads={3}
                                                    acceptedFileTypes={['image/*']}
                                                    imagePreviewMaxHeight={200}
                                                    server={{
                                                        url: filepondUrl,
                                                        process: {
                                                            method: 'POST',
                                                            headers: {
                                                                Authorization: filepondToken
                                                            },
                                                        },
                                                    }}
                                                />
                                            </Suspense>
                                        )}
                                    </Box>
                                </Grid2>
                                <Grid2 size={{ xs: 12, sm: 4, md: 3 }}>
                                    <Grid2 container spacing={2}>
                                        <Grid2 size={{ xs: 12 }}>
                                            <Typography variant="body1" fontWeight={700}>Category</Typography>
                                            {editMode && (
                                                <TextField
                                                    select
                                                    fullWidth
                                                    id="category_id"
                                                    name="category_id"
                                                    hiddenLabel
                                                    value={editFormik.values.category_id}
                                                    onChange={editFormik.handleChange}
                                                    error={editFormik.touched.category_id && Boolean(editFormik.errors.category_id)}
                                                    helperText={editFormik.touched.category_id && editFormik.errors.category_id}
                                                    size='small'

                                                >
                                                    {category.map((cat) => (
                                                        <MenuItem key={cat.id} value={cat.id}>
                                                            {cat.name}
                                                        </MenuItem>
                                                    ))}
                                                </TextField>
                                            )}
                                            {!editMode && (
                                                <>
                                                    {project.category?.name && (
                                                        <Chip icon={<CategoryRounded />} label={project.category?.name} color="info" size='small' />
                                                    )}
                                                    {!project.category?.name && (
                                                        <Chip icon={<CategoryRounded />} label="No Category" color="warning" size='small' />
                                                    )}
                                                </>
                                            )}

                                        </Grid2>
                                        {/* <Grid2 size={{ xs: 12 }}>
                                            <Typography variant="body1" fontWeight={700}>Group Members</Typography>
                                            <Chip icon={<PersonRounded />} label={project.created_by} size='small' onClick={(e) => { handleShowUserInformation(e, project.created_by) }} />
                                        </Grid2> */}
                                    </Grid2>
                                </Grid2>
                            </Grid2>
                        </>
                    )}
                </DialogContent>
            </Dialog >
            <Dialog
                open={deleteAttachmentOpen}
                onClose={handleDeleteAttachmentClose}
                fullWidth
            >
                <DialogTitle>
                    Delete Attachment
                </DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to delete this project attachment?
                        <br /><br />
                        Filename: <br /><code>{deleteAttachment?.url}</code>
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleDeleteAttachmentClose} color="primary" startIcon={<CloseRounded />}>
                        Cancel
                    </Button>
                    <LoadingButton
                        color="error"
                        onClick={handleDeleteAttachment}
                        loading={deleteAttachmentLoading}
                        startIcon={<DeleteRounded />}
                        loadingPosition='start'
                    >
                        Delete
                    </LoadingButton>
                </DialogActions>
            </Dialog>
            <UserInfoPopover open={UserInfoPopoverOpen} anchor={UserInfoPopoverAnchorEl} onClose={() => setUserInfoPopoverOpen(false)} userId={UserInfoPopoverUserId} />
        </>

    )
}
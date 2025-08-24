import React, { useState, useEffect, useCallback } from 'react';
import {
    Box,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Paper,
    IconButton,
    Typography,
    Alert,
    CircularProgress,
    Card,
    CardContent,
    Tooltip,
    alpha,
    Fade,
    InputAdornment,
} from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon, Search as SearchIcon, Add as AddIcon } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useTheme } from '@mui/material/styles';
import api from '../api/api';
import { CORE_BASE_URL } from '../api/routesConfig';
import CenterModal from '../components/commonComponents/modal/CenterModal';
import toasty from '../utils/toasty.util';
import FlatTable from '../components/commonComponents/table/FlatTable';
import CustomSearchField from '../components/commonComponents/custom-tags/CustomSearchField';

const Area = () => {
    const theme = useTheme();
    const [areas, setAreas] = useState([]);
    const [filteredAreas, setFilteredAreas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [openDialog, setOpenDialog] = useState(false);
    const [editArea, setEditArea] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState({
        name: ''
    });
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedArea, setSelectedArea] = useState(null);
    const [btnLoader, setBtnLoader] = useState(false);
    const [search, setSearch] = useState('')

    // Define table columns
    const columns = [
        { id: 'name', name: 'Name', canSort: false },
        { id: 'actions', name: 'Actions', canSort: false }
    ];

    useEffect(() => {
        fetchAreas();
    }, []);

    useEffect(() => {
        if (searchTerm.trim() === '') {
            setFilteredAreas(areas);
        } else {
            const filtered = areas.filter(area =>
                area.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredAreas(filtered);
        }
    }, [searchTerm, areas]);

    const fetchAreas = async () => {
        try {
            setLoading(true);
            const response = await api.get(CORE_BASE_URL, '/areas');
            setAreas(response.data.data);
            setFilteredAreas(response.data.data);
            setError(null);
        } catch (err) {
            console.error('Error fetching areas:', err);
            setError('Failed to fetch areas. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleOpenDialog = (area = null) => {
        if (area) {
            setEditArea(area);
            setFormData({ name: area.name });
        } else {
            setEditArea(null);
            setFormData({ name: '' });
        }
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setEditArea(null);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSearchChange = (e) => {
        console.log(e, "???????");

        // setSearchTerm(e.target.value);
        setSearchTerm(e)
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setError(null);

            if (!formData.name) {
                setError('Area name is required.');
                return;
            }

            let response;
            if (editArea) {
                response = await api.put(CORE_BASE_URL, `/areas/${editArea._id}`, formData);
            } else {
                response = await api.post(CORE_BASE_URL, '/areas', formData);
            }

            if (response.data && response.data.error) {
                setError(response.data.error);
                return;
            }

            fetchAreas();
            handleCloseDialog();
        } catch (err) {
            console.error('Error saving area:', err);
            const errorMessage = err.response?.data?.message || 'Failed to save area. Please try again.';
            setError(errorMessage);
        }
    };

    const handleDeleteAreaModal = (area) => {
        setSelectedArea(area);
        setIsDeleteModalOpen(true);
    };

    const closeDeleteModal = () => {
        setIsDeleteModalOpen(false);
        setSelectedArea(null);
    };

    const confirmConfirmationModal = useCallback(async () => {
        try {
            setBtnLoader(true);
            const response = await api.delete(CORE_BASE_URL, `/areas/${selectedArea._id}`);

            if (response.data.success) {
                toasty.success(response.data.message || "Area deleted.");
                fetchAreas();
            } else {
                toasty.error(response.data.message || "Failed to delete Area.");
            }
        } catch (error) {
            console.error("Error deleting Area:", error);
            toasty.error(error.response?.data?.message || "Failed to delete Area structure");
        } finally {
            setBtnLoader(false);
            closeDeleteModal();
        }
    }, [selectedArea]);

    if (loading) {
        return (
            <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                minHeight="80vh"
                sx={{
                    background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
                    borderRadius: '16px',
                    p: 4
                }}
            >
                <CircularProgress sx={{ color: 'white' }} />
            </Box>
        );
    }

    return (
        <Box sx={{ p: 1 }}>
            <Box sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 3,
                p: 1,
            }}>
                <Typography variant="p" sx={{
                    color: 'black',
                    fontWeight: 'bold',
                    textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
                }}>
                    Areas
                </Typography>
                <Button
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => handleOpenDialog()}
                    sx={{
                        background: 'white',
                        color: theme.palette.primary.main,
                        '&:hover': {
                            background: alpha(theme.palette.primary.main, 0.1),
                        },
                    }}
                >
                    Add Area
                </Button>
            </Box>

            {error && (
                <Fade in={!!error}>
                    <Box>
                        <Alert severity="error" sx={{ mb: 2, borderRadius: '12px' }}>
                            {error}
                        </Alert>
                    </Box>
                </Fade>
            )}

            <Card sx={{ mb: 3, borderRadius: '12px', boxShadow: 3 }}>
                <CardContent>
                    <CustomSearchField
                        onChange={handleSearchChange}
                        value={searchTerm}
                        type="text"
                        placeholder="Search expenses"
                    />
                </CardContent>

            </Card>



            <FlatTable
                className="height-md"
                list={filteredAreas}
                itemKey={(area) => area._id}
                columns={columns}
                loader={loading}
                renderRow={(area) => (
                    <>
                        <td>{area.name}</td>
                        <td>
                            <Box sx={{ display: 'flex', gap: 1 }}>
                                <Tooltip title="Edit">
                                    <IconButton
                                        onClick={() => handleOpenDialog(area)}
                                        sx={{
                                            color: theme.palette.primary.main,
                                            '&:hover': {
                                                backgroundColor: alpha(theme.palette.primary.main, 0.1),
                                            },
                                        }}
                                    >
                                        <EditIcon />
                                    </IconButton>
                                </Tooltip>
                                <Tooltip title="Delete">
                                    <IconButton
                                        onClick={() => handleDeleteAreaModal(area)}
                                        sx={{
                                            color: theme.palette.error.main,
                                            '&:hover': {
                                                backgroundColor: alpha(theme.palette.error.main, 0.1),
                                            },
                                        }}
                                    >
                                        <DeleteIcon />
                                    </IconButton>
                                </Tooltip>
                            </Box>
                        </td>
                    </>
                )}
                emptyMessage="No areas found"
            />


            <CenterModal
                size='sm'
                show={isDeleteModalOpen}
                title='Delete Area'
                onClose={closeDeleteModal}
                onConfirm={confirmConfirmationModal}
                modalBody='Are you sure you want to delete this area?'
                showFooter={true}
                loader={btnLoader}
                setLoader={setBtnLoader}
                data={selectedArea}
            />

            <Dialog
                open={openDialog}
                onClose={handleCloseDialog}
                maxWidth="sm"
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: '16px',
                        boxShadow: 3,
                    }
                }}
            >
                <DialogTitle sx={{
                    background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
                    color: 'white',
                    fontWeight: 'bold'
                }}>
                    {editArea ? 'Edit Area' : 'Add New Area'}
                </DialogTitle>
                <DialogContent sx={{ p: 3 }}>
                    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
                        <TextField
                            fullWidth
                            label="Area Name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            margin="normal"
                            required
                            sx={{ mb: 2 }}
                        />
                    </Box>
                </DialogContent>
                <DialogActions sx={{ p: 2 }}>
                    <Button onClick={handleCloseDialog} sx={{ borderRadius: '8px' }}>
                        Cancel
                    </Button>
                    <Button
                        onClick={handleSubmit}
                        variant="contained"
                        sx={{
                            borderRadius: '8px',
                            background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.secondary.main} 90%)`,
                        }}
                    >
                        {editArea ? 'Update' : 'Add'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default Area;


import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Search, Plus, MapPin, Calendar, Phone, Trash2, Edit } from 'lucide-react';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [items, setItems] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        itemName: '',
        description: '',
        type: 'Lost',
        location: '',
        contactInfo: ''
    });
    const [editingId, setEditingId] = useState(null);

    const fetchItems = async (search = '') => {
        try {
            const url = search 
                ? `https://lost-found-item-management-system-1-tem3.onrender.com/api/items/search?name=${search}`
                : 'https://lost-found-item-management-system-1-tem3.onrender.com/api/items';
            const { data } = await axios.get(url);
            setItems(data);
        } catch (error) {
            console.error('Error fetching items', error);
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchItems(searchTerm);
    };

    const handleOpenModal = (item = null) => {
        if (item) {
            setFormData({
                itemName: item.itemName,
                description: item.description,
                type: item.type,
                location: item.location,
                contactInfo: item.contactInfo
            });
            setEditingId(item._id);
        } else {
            setFormData({
                itemName: '',
                description: '',
                type: 'Lost',
                location: '',
                contactInfo: ''
            });
            setEditingId(null);
        }
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` }
            };

            if (editingId) {
                await axios.put(`https://lost-found-item-management-system-1-tem3.onrender.com/api/items/${editingId}`, formData, config);
            } else {
                await axios.post('https://lost-found-item-management-system-1-tem3.onrender.com/api/items', formData, config);
            }

            setShowModal(false);
            fetchItems(searchTerm);
        } catch (error) {
            alert(error.response?.data?.message || 'Error saving item');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this item?')) {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` }
                };
                await axios.delete(`https://lost-found-item-management-system-1-tem3.onrender.com/api/items/${id}`, config);
                fetchItems(searchTerm);
            } catch (error) {
                alert(error.response?.data?.message || 'Error deleting item');
            }
        }
    };

    return (
        <div className="container">
            <div className="dashboard-header">
                <h2>{user?.name}'s Dashboard</h2>
                <button className="btn" onClick={() => handleOpenModal()} style={{ width: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Plus size={20} /> Report Item
                </button>
            </div>

            <form onSubmit={handleSearch} className="search-bar">
                <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Search by name or category (Lost/Found)..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button type="submit" className="btn" style={{ width: 'auto', padding: '0.75rem 2rem' }}>
                    <Search size={20} />
                </button>
            </form>

            <div className="items-grid">
                {items.length === 0 ? (
                    <p style={{ color: 'var(--text-muted)' }}>No items found.</p>
                ) : (
                    items.map(item => (
                        <div key={item._id} className="item-card">
                            <div className="item-header">
                                <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>{item.itemName}</h3>
                                <span className={`badge ${item.type.toLowerCase()}`}>{item.type}</span>
                            </div>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', minHeight: '3rem' }}>
                                {item.description}
                            </p>
                            <div className="item-meta">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <MapPin size={16} /> {item.location}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Calendar size={16} /> {new Date(item.date).toLocaleDateString()}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Phone size={16} /> {item.contactInfo}
                                </div>
                                <div style={{ marginTop: '0.5rem', color: 'var(--primary)', fontSize: '0.8rem' }}>
                                    Reported by: {item.user?.name}
                                </div>
                            </div>

                            {user && user._id === item.user?._id && (
                                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem' }}>
                                    <button 
                                        className="btn btn-secondary" 
                                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                                        onClick={() => handleOpenModal(item)}
                                    >
                                        <Edit size={16} /> Edit
                                    </button>
                                    <button 
                                        className="btn btn-danger" 
                                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                                        onClick={() => handleDelete(item._id)}
                                    >
                                        <Trash2 size={16} /> Delete
                                    </button>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>

            {/* Modal */}
            {showModal && (
                <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
                    <div className="card" style={{ width: '100%', maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: 'var(--text-main)' }}>
                            {editingId ? 'Edit Item' : 'Report Item'}
                        </h3>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Item Name</label>
                                <input type="text" className="form-control" required value={formData.itemName} onChange={(e) => setFormData({...formData, itemName: e.target.value})} />
                            </div>
                            <div className="form-group">
                                <label>Type</label>
                                <select className="form-control" value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})}>
                                    <option value="Lost">Lost</option>
                                    <option value="Found">Found</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Description</label>
                                <textarea className="form-control" required rows="3" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}></textarea>
                            </div>
                            <div className="form-group">
                                <label>Location (where it was lost/found)</label>
                                <input type="text" className="form-control" required value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} />
                            </div>
                            <div className="form-group">
                                <label>Contact Info (Phone/Email)</label>
                                <input type="text" className="form-control" required value={formData.contactInfo} onChange={(e) => setFormData({...formData, contactInfo: e.target.value})} />
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn">{editingId ? 'Update' : 'Submit'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;

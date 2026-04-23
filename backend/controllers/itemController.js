const Item = require('../models/Item');

// @desc    Add new item
// @route   POST /api/items
// @access  Private
const addItem = async (req, res) => {
    try {
        const { itemName, description, type, location, date, contactInfo } = req.body;

        const item = new Item({
            itemName,
            description,
            type,
            location,
            date,
            contactInfo,
            user: req.user.id
        });

        const createdItem = await item.save();
        res.status(201).json(createdItem);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    View all items
// @route   GET /api/items
// @access  Public
const getItems = async (req, res) => {
    try {
        const items = await Item.find().populate('user', 'name email').sort({ createdAt: -1 });
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Search items
// @route   GET /api/items/search?name=xyz
// @access  Public
const searchItems = async (req, res) => {
    try {
        const keyword = req.query.name ? {
            $or: [
                { itemName: { $regex: req.query.name, $options: 'i' } },
                { type: { $regex: req.query.name, $options: 'i' } }
            ]
        } : {};

        const items = await Item.find({ ...keyword }).populate('user', 'name email');
        res.json(items);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    View item by ID
// @route   GET /api/items/:id
// @access  Public
const getItemById = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id).populate('user', 'name email');

        if (item) {
            res.json(item);
        } else {
            res.status(404).json({ message: 'Item not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Update item
// @route   PUT /api/items/:id
// @access  Private
const updateItem = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }

        // Check for user ownership
        if (item.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized to update this item' });
        }

        const updatedItem = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedItem);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Delete item
// @route   DELETE /api/items/:id
// @access  Private
const deleteItem = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }

        // Check for user ownership
        if (item.user.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized to delete this item' });
        }

        await item.deleteOne();
        res.json({ message: 'Item removed' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    addItem,
    getItems,
    searchItems,
    getItemById,
    updateItem,
    deleteItem
};

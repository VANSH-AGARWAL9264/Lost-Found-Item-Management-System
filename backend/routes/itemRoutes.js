const express = require('express');
const router = express.Router();
const {
    addItem,
    getItems,
    searchItems,
    getItemById,
    updateItem,
    deleteItem
} = require('../controllers/itemController');
const { protect } = require('../middleware/auth');

// Note: Ensure /search route is defined BEFORE /:id route so it is not treated as an ID
router.get('/search', searchItems);

router.route('/')
    .get(getItems)
    .post(protect, addItem);

router.route('/:id')
    .get(getItemById)
    .put(protect, updateItem)
    .delete(protect, deleteItem);

module.exports = router;

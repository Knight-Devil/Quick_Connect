const express = require('express')
const router = express.Router()
const authMiddleware = require('../middlewares/authMiddleware')
const { getAllUsersController, getAllDoctorsController, approveDoctorController } = require('../controllers/adminCtrl')

// GET || Users
router.get('/getAllUsers', authMiddleware, getAllUsersController)

// GET || Doctors
router.get('/getAllDoctors', authMiddleware, getAllDoctorsController)

// Approve Doctor || POST
router.post('/approveDoctor', authMiddleware, approveDoctorController)

module.exports = router
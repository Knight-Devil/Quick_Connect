const express = require('express')
const { loginController, registerController,
    authController, applyDoctorController,
    getAllNotificationController, deleteAllNotificationController,
    getAllDoctorsController, bookAppointmentController,
    bookingAvailabilityController, userAppointmentController,
    userAppointmentdoctorInfoController } = require('../controllers/userCtrl')
const authMiddleware = require('../middlewares/authMiddleware')

const router = express.Router()

// Login || POST
router.post('/login', loginController)

// Register || POST
router.post('/register', registerController)

// Auth || POST
router.post('/getUserData', authMiddleware, authController)

// Apply Doctor || POST
router.post('/apply-doctor', authMiddleware, applyDoctorController)

// Notification || POST
router.post('/get-all-notification', authMiddleware, getAllNotificationController)

// Notification || POST
router.post('/delete-all-notification', authMiddleware, deleteAllNotificationController)

// Notification || GET
router.get('/get-all-doctors', authMiddleware, getAllDoctorsController)

// Book apppointment || POST
router.post('/book-appointment', authMiddleware, bookAppointmentController)

// Booking availability || POST
router.post('/booking-availability', authMiddleware, bookingAvailabilityController)

// Appointments list || GET
router.get('/user-appointments', authMiddleware, userAppointmentController)

// Appointments list || GET
router.get('/user-appointments-doctorInfo', authMiddleware, userAppointmentdoctorInfoController)

module.exports = router
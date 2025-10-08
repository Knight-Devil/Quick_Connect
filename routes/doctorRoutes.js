const express = require('express')
const router = express.Router()
const authMiddleware = require('../middlewares/authMiddleware')
const { getDoctorInfoController, updateDoctorInfoController,
    getDoctorDetailsController, getDoctorAppointmentsController,
    updateAppointmentStatusController
} = require('../controllers/doctorCtrl')

// POST || doctor profile...
router.post('/getDoctorInfo', authMiddleware, getDoctorInfoController)

// POST || update profile...
router.post('/updateDoctorInfo', authMiddleware, updateDoctorInfoController)

// POST || doctor details...
router.post('/getDoctorDetails', authMiddleware, getDoctorDetailsController)

// GET || get Appointments...
router.get('/doctor-appointments', authMiddleware, getDoctorAppointmentsController)

// POST || update appointment status...
router.post('/update-appointment-status', authMiddleware, updateAppointmentStatusController)

module.exports = router
const docModel = require('../models/docModels')
const appointmentModel = require('../models/appointmentModels')
const userModel = require('../models/userModels')

const getDoctorInfoController = async (req, res) => {
    try {
        const doctor = await docModel.findOne({ userId: req.body.userId })
        res.status(200).send({
            success: true,
            message: 'doctor data fetched successfully',
            data: doctor
        })

    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            error,
            message: 'Error in fetching details'
        })
    }
}

const updateDoctorInfoController = async (req, res) => {
    try {
        const doctor = await docModel.findOneAndUpdate({ userId: req.body.userId }, req.body)
        res.status(201).send({
            success: true,
            message: 'Doctor profile updated',
            data: doctor
        })

    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            error,
            message: 'Profile update error'
        })
    }
}

// getting doctor by ID...

const getDoctorDetailsController = async (req, res) => {
    try {
        const doctor = await docModel.findOne({ _id: req.body.doctorId })
        res.status(200).send({
            success: true,
            message: 'Doctor details fetched successfully',
            data: doctor
        })

    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            error,
            message: 'Error in getting doctor details'
        })
    }
}

const getDoctorAppointmentsController = async (req, res) => {
    try {
        const doctor = await docModel.findOne({ userId: req.body.userId })
        const appointments = await appointmentModel.find({ doctorId: doctor._id })

        res.status(200).send({
            success: true,
            message: 'Appointments fetched successfully',
            data: appointments,
        })

    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            error,
            message: 'Error in doctor appointments'
        })
    }
}

const updateAppointmentStatusController = async (req, res) => {
    try {
        const { appointmentId, status } = req.body
        const appointments = await appointmentModel.findByIdAndUpdate(appointmentId, { status })
        const user = await userModel.findOne({ _id: appointments.userId })
        const notification = user.notification
        notification.push({
            type: 'status-updates',
            message: `Appointment has been ${status}`,
            onClickPath: "/doctor-appointments"
        })
        await user.save()

        res.status(200).send({
            success: true,
            message: 'Appointment status updated'
        })

    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            error,
            message: 'Error in updating appointment status'
        })
    }
}

module.exports = {
    getDoctorInfoController, updateDoctorInfoController,
    getDoctorDetailsController, getDoctorAppointmentsController,
    updateAppointmentStatusController
}
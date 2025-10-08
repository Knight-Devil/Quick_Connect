const userModel = require('../models/userModels')
const docModel = require('../models/docModels')

const getAllUsersController = async (req, res) => {
    try {

        const users = await userModel.find({})
        res.status(200).send({
            success: true,
            message: 'Users List',
            data: users

        })

    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            message: 'Error while fetching users',
            error

        })
    }
}

const getAllDoctorsController = async (req, res) => {
    try {
        const doctors = await docModel.find({})
        res.status(200).send({
            success: true,
            message: 'Doctors List',
            data: doctors
        })

    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            error,
            message: 'Error while fetching doctors'
        })
    }
}

// doctor account status controller...
const approveDoctorController = async (req, res) => {
    try {
        const { status, doctorId } = req.body
        const doctor = await docModel.findByIdAndUpdate(doctorId, { status })
        const user = await userModel.findOne({ _id: doctor.userId })

        const notification = user.notification
        notification.push({
            type: "doctor-account-request-accepted",
            message: `Your doctor account request is ${status}`,
            onClickPath: '/notification'
        })
        user.isDoctor = status === 'approved' ? true : false
        await user.save()
        res.status(201).send({
            success: true,
            message: "Account Approved",
            data: doctor
        })

    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            error,
            message: 'Error while Approving'
        })
    }
}

module.exports = { getAllDoctorsController, getAllUsersController, approveDoctorController }
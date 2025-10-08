const userModel = require('../models/userModels')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const docModel = require('../models/docModels')
const appointmentModel = require('../models/appointmentModels')
const moment = require('moment')

// register callback function which fetches request and response
const registerController = async (req, res) => {
    try {
        // checking if the email id already exists in the database
        const existingUser = await userModel.findOne({ email: req.body.email })
        if (existingUser) {
            return res.status(200).send({ message: 'User already exists', success: false })
        }
        // getting password from the user input and then using bcrypt
        const password = req.body.password
        // greater the no. of rounds in genSalt more time will the program take to encrpt it...
        const salt = await bcrypt.genSalt(10)
        // hashedPassword is the finally encrpted password
        const hashedPassword = await bcrypt.hash(password, salt)

        req.body.password = hashedPassword

        const newUser = new userModel(req.body)
        await newUser.save()
        res.status(201).send({ message: 'Registered Successfully', success: true })
    }
    catch (error) {
        console.log(error)
        res.status(500).send({ success: false, message: `Register Controller ${error.message}` })
    }
}

//  login callback function which will check if the user is registered or not...if not then it will redirect to the register page...
const loginController = async (req, res) => {
    try {
        // checking if the user actually exists..
        const user = await userModel.findOne({ email: req.body.email })
        if (!user) {
            return res.status(200).send({ message: 'User not found', success: false })
        }
        const isMatch = await bcrypt.compare(req.body.password, user.password)
        if (!isMatch) {
            // checked password but res for both email & password to make it more secure..stating invalid password would act as a hint for breachers...
            return res.status(200).send({ message: 'Invalid email / password', success: false })
        }
        // sign provides the access to required page, expiry time etc when the correct SECRET is provided...
        // here the token expires in 1 day hence the user must re-login after a day...
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' })
        // if key value pair is same then you can write it only once...here 'token' else we would have written 'token:token'...
        return res.status(200).send({ message: 'Logged In Successfully', success: true, token })

    }
    catch (error) {
        console.log(error)
        res.status(500).send({ success: false, message: `Login Controller ${error.message}` })
    }

}

const authController = async (req, res) => {
    try {
        const user = await userModel.findById({ _id: req.body.userId })
        user.password = undefined
        if (!user) {
            return res.status(200).send({ message: 'User not found', success: false })
        }
        else {
            // token authorized and hence responding by sending user name and email via a response ...
            res.status(200).send({
                success: true, data: user
            })
        }
    } catch (error) {
        console.log(error)
        res.status(500).send({ message: 'Authorization error', success: false, error })
    }

}

const applyDoctorController = async (req, res) => {
    try {
        const newDoctor = await docModel({ ...req.body, status: 'pending' })
        await newDoctor.save()
        const adminUser = await userModel.findOne({ isAdmin: true })

        const notification = adminUser.notification
        // notifying the admin with a new request from a newly registered doctor...
        notification.push({
            type: 'apply-doctor-request',
            message: `${newDoctor.firstName} ${newDoctor.lastName} has applied for a doctor account`,
            data: {
                doctorId: newDoctor._id,
                name: newDoctor.firstName + " " + newDoctor.lastName,
                onClickPath: '/admin/doctors'
            }
        })
        await userModel.findByIdAndUpdate(adminUser._id, { notification })
        res.status(201).send({
            success: true,
            message: 'Doctor account request sent successfully'
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            success: false,
            error,
            message: 'Error while applying for doctor'
        })
    }
}

// notification controller
const getAllNotificationController = async (req, res) => {
    try {

        const user = await userModel.findOne({ _id: req.body.userId })
        const seenNotification = user.seenNotification
        const notification = user.notification

        seenNotification.push(...notification)
        user.notification = []
        user.seenNotification = notification

        const updatedUser = await user.save()
        res.status(200).send({
            message: 'All notifications marked as read',
            success: true,
            data: updatedUser
        })

    } catch (error) {
        console.log(error)
        res.status(500).send({
            message: 'Error in notification',
            success: false,
            error
        })
    }
}


// delete notifications...

const deleteAllNotificationController = async (req, res) => {
    try {
        const user = await userModel.findOne({ _id: req.body.userId })
        user.seenNotification = []
        user.notification = []

        const updatedUser = await user.save(0)
        updatedUser.password = undefined

        res.status(200).send({
            message: 'All notifications deleted',
            success: true,
            data: updatedUser
        })


    } catch (error) {
        console.log(error)
        res.status(500).send({
            message: 'Error in deleting notifications',
            success: false,
            error
        })
    }
}

// get all doctors for user...
const getAllDoctorsController = async (req, res) => {
    try {
        const doctors = await docModel.find({ status: 'approved' })
        res.status(200).send({
            success: true,
            message: 'Doctor list fetched successfully',
            data: doctors
        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            message: 'Error while fetching doctors',
            success: false,
            error
        })
    }
}

const bookAppointmentController = async (req, res) => {
    try {
        req.body.date = moment(req.body.date, 'DD-MM-YYYY').toISOString()
        req.body.time = moment(req.body.time, 'HH:mm').toISOString()
        req.body.status = 'pending'
        const newAppointment = new appointmentModel(req.body)
        await newAppointment.save()
        const user = await userModel.findOne({ _id: req.body.doctorInfo.userId })
        user.notification.push({
            type: 'new-appointment-request',
            message: `A new appointment request from ${req.body.userInfo.name}`,
            onClickPath: "/user/appointments"
        })
        await user.save()
        res.status(200).send({
            success: true,
            message: 'Appointment booked successfully',
        })

    } catch (error) {
        console.log(error)
        res.status(500).send({
            message: 'Error while booking appointment',
            success: false,
            error
        })
    }
}

const bookingAvailabilityController = async (req, res) => {
    try {

        const doctorId = req.body.doctorId
        const date = moment(req.body.date, 'DD-MM-YYYY').toISOString()
        const fromTime = moment(req.body.time, 'HH:mm').subtract(15, "minutes").toISOString()
        const toTime = moment(req.body.time, 'HH:mm').add(15, "minutes").toISOString()

        const appointments = await appointmentModel.find({
            doctorId,
            date,
            time: {
                $gte: fromTime, $lte: toTime
            }
        })


        if (appointments.length > 0) {
            res.status(200).send({
                success: true,
                message: 'Appointment not available at given time',
            })
        } else {
            res.status(200).send({
                success: true,
                message: 'Appointment available at given time',
            })
        }

    } catch (error) {
        console.log(error)
        res.status(500).send({
            message: 'Error while checking availability ',
            success: false,
            error
        })
    }
}

// displaying the appointment list...
const userAppointmentController = async (req, res) => {
    try {
        const appointments = await appointmentModel.find({ userId: req.body.userId })


        res.status(200).send({
            success: true,
            data: appointments,
            message: 'appointments fetched successfully',

        })
    } catch (error) {
        console.log(error)
        res.status(500).send({
            message: 'Error in fetching appointments ',
            success: false,
            error
        })
    }
}

const userAppointmentdoctorInfoController = async (req, res) => {

    try {
        const doctor = await userModel.find({ _id: req.body.doctorId })

        res.status(200).send({
            success: true,
            data: doctor,
            message: 'doctor info fetched successfully',

        })

    } catch (error) {
        console.log(error)
        res.status(500).send({
            message: 'Error in fetching doctor info ',
            success: false,
            error
        })
    }

}


module.exports = {
    loginController, registerController,
    authController, applyDoctorController,
    getAllNotificationController, deleteAllNotificationController,
    getAllDoctorsController, bookAppointmentController,
    bookingAvailabilityController, userAppointmentController,
    userAppointmentdoctorInfoController
}
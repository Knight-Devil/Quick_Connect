import React from 'react'
import { useNavigate } from 'react-router-dom'

const DoctorList = ({ doctor }) => {
    const navigate = useNavigate()
    return (
        <>
            <div className='card m-3' onClick={() => navigate(`/doctor/book-appointment/${doctor._id}`)} style={{ cursor: "pointer" }}>
                <div className='card-header'>
                    <b>Dr. {doctor.firstName} {doctor.lastName}</b>
                </div>
                <div className='card-body'>
                    <p>
                        <b>
                            Specialization:</b> {doctor.specialization}

                    </p>
                    <p>
                        <b>
                            Experience:</b> {doctor.experience}

                    </p>
                    <p>
                        <b>
                            Clinic timings:</b> {doctor.timings[0]} - {doctor.timings[1]}

                    </p>
                    <p>
                        <b>
                            Address:</b> {doctor.Address}

                    </p>
                    <p>
                        <b>
                            Fees:</b> {doctor.fees}

                    </p>

                </div>
            </div>
        </>
    )
}

export default DoctorList
// react arrow function with export is 'rafce' 
import React from 'react'
import "../styles/LayoutStyles.css"
import { Badge, message } from 'antd'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { AdminMenu } from '../Data/Sidebar';
import { UserMenu } from './../Data/Sidebar';

const Layout = ({ children }) => {
    const { user } = useSelector(state => state.user)
    const location = useLocation()

    const navigate = useNavigate()


    // logout function..
    const handleLogout = () => {
        localStorage.clear()
        message.success('Logout Successful')
        navigate('/login')
    }

    //=============doctor menu==============
    const DoctorMenu = [
        {
            name: 'Home',
            path: '/',
            icon: 'fa-solid fa-house-user'
        },
        {
            name: 'Appointments',
            path: '/doctor-appointments',
            icon: 'fa-solid fa-clipboard-list'
        },
        {
            name: 'Profile',
            path: `/doctor/profile/${user?._id}`,
            icon: 'fa-regular fa-id-card'
        }
    ]
    //=============doctor menu==============


    // rendering menu list..
    const SidebarMenu = user?.isAdmin ? AdminMenu : user?.isDoctor ? DoctorMenu : UserMenu
    return (
        <>
            <div className="main">
                <div className="layout">
                    <div className='sidebar'>
                        <div className='logo'>
                            <h6>QuickConnect</h6>
                            <hr></hr>

                        </div>
                        <div className='menu'>
                            {SidebarMenu.map(menu => {
                                const isActive = location.pathname === menu.path
                                return (
                                    <>
                                        <div className={`menu-item ${isActive && 'active'}`}>
                                            <i className={menu.icon}></i>
                                            <Link to={menu.path}>{menu.name}</Link>
                                        </div>
                                    </>
                                )
                            })}
                            <div className={`menu-item `} onClick={handleLogout}>
                                <i className='fa-solid fa-arrow-right-from-bracket'></i>
                                <Link to="/login">Logout</Link>
                            </div>
                        </div>
                    </div>
                    <div className='content'>
                        <div className='header'>
                            <div className='header-content' >
                                <Badge count={user && user.notification.length} onClick={() => { navigate('/notification') }} className='m-3'>
                                    <i class="fa-solid fa-envelope" style={{ cursor: 'pointer' }}></i>
                                </Badge>
                                <Link to="/profile">{user?.name}</Link>
                            </div>
                        </div>
                        <div className='body'>{children}</div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Layout
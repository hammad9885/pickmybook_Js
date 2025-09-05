import React from 'react'
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import ProfileFirst from '../components/Profile/ProfileFirst';
import ProfileSecond from '../components/Profile/ProfileSecond';
import PasswordManager from '../components/Profile/PasswordManager';
import Footer from '../components/Footer';
import TopHeader from '../components/TopHeader';
function Profile() {
    

    return (
        <>
        <TopHeader />
            <Header />
            <Navbar />
            <ProfileFirst />
            <ProfileSecond />
            <PasswordManager />
            <Footer />
        </>
    )
}
export default Profile;
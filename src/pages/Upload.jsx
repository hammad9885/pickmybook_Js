import React from 'react'
import Footer from '../components/Footer';
import TopHeader from '../components/TopHeader';
import BookFirst from '../components/Booking/BookFirst';
import BookSecond from '../components/Booking/BookSecond';
import Navbar from '../components/Navbar';
import ButtonFirst from '../components/BookButton/ButtonFirst';
import TravellerDetails from '../components/BookButton/TravellerDetails';
import BTFirst from '../components/ButtonTwo/BTFirst';
import BTHFirst from '../components/Buttonthree/BTHFirst';

function Upload() {
    

    return (
        <>
        <TopHeader />
        <Navbar />
        <BTHFirst />
        <TravellerDetails />
        <Footer />
        </>
    )
}
export default Upload;
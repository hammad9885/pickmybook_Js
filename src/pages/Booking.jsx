import React from 'react'
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import BookFirst from '../components/Booking/BookFirst';
import BookSecond from '../components/Booking/BookSecond';
import Footer from '../components/Footer';
import TopHeader from '../components/TopHeader';
function Booking() {
    

    return (
        <>
        <TopHeader />
            <Header />
            <Navbar />
            <BookFirst />
            <BookSecond />
            <Footer />
        </>
    )
}
export default Booking;
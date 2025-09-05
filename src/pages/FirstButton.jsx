import React from 'react'
import TopHeader from './components/TopHeader';
import ButtonFirst from '../components/BookButton/ButtonFirst';
import TravellerDetails from '../components/BookButton/TravellerDetails';
import Footer from '../components/Footer';

function FirstButton() {
    

    return (
        <>
            <TopHeader />
            <ButtonFirst />
            <TravellerDetails />
            <Footer />
        </>
    )
}
export default FirstButton;
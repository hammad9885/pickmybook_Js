import React from 'react'
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import DBFirstSection from '../components/Dashboard/DBFirstSection';
import Footer from '../components/Footer';
import DBSecondSection from '../components/Dashboard/DBSecondSection';
import DBThrid from '../components/Dashboard/DBThrid';
import DBFour from '../components/Dashboard/DBFour';
import DBFive from '../components/Dashboard/DBFive';
import TopHeader from '../components/TopHeader';

function Dashboard() {
    

    return (
        <>
        <TopHeader />
            <Header />
            <Navbar />
            <DBFirstSection />
            <DBSecondSection />
            <DBThrid />
            <DBFour />
            <DBFive />
            <Footer />
        </>
    )
}
export default Dashboard;
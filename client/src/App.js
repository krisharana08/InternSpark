import React from "react";
import { Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

//  all imports remain same ...
import LogoHead from "./components/LogoHead";
import AdminHeader from "./components/AdminHeader";
import CompanyHeader from "./components/Company/CompanyHeader";
import StudentHeader from "./components/Student/StudentHeader";
import Company from "./components/Company";
import Students from "./components/Students";
import Internship from "./components/Internship";
import LoginPage from "./components/LoginPage";
import CompanyInternship from "./components/Company/CompanyInternship";
import EditInternship from "./components/Company/EditInternship";
import Applications from "./components/Company/Applications";
import Profile from "./components/Company/Profile"
import AdDashboard from "./components/AdDashboard";
import FeedbackDisplay from "./components/FeedbackDisplay";
import CompanyDashboard from "./components/Company/CompanyDashboard";
import StudentDashboard from "./components/Student/StudentDashboard";
import Header from "./components/commanPages/Header";
import Homepage from "./components/commanPages/Homepage";
import Footer from "./components/commanPages/Footer";
import CompanyList from "./components/Student/CompanyList";
import InternshipPage from "./components/Student/InternshipPage";
import ApplyInternship from "./components/Student/ApplyInternship";
import Application from "./components/Student/Application";
import Registration from "./components/Registration";
import StudentProfile from "./components/Student/StudentProfile";
import ManageStudentProfile from "./components/Student/ManageStudentProfile";
import AboutUs from "./components/commanPages/AboutUs";
import ContactUs from "./components/commanPages/ContactUs"
import Feedback from "./components/commanPages/Feedback"
import ProfileEdit from "./components/Company/ProfileEdit"
import CompanyProfile from "./components/Company/CompanyProfile";
import AddInternship from "./components/Company/AddInternship";
import PrivacyPolicy from "./components/commanPages/PrivacyPolicy";
import TermsCondition from "./components/commanPages/TermsCondition";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";
import ApplicationReport from "./components/reports/ApplicationReport";
import StudentReport from "./components/reports/StudentReport";
import CompanyReport from "./components/reports/CompanyReport";
import CompanyInternships from "./components/reports/CompanyInternships";
import ChangePassword from "./components/ChangePassword";
import FeedbackReport from "./components/reports/feedbackReport";
import ContactusReport from "./components/reports/ContactusReport";
import StudentProject from "./components/Student/StudentProject";
import StudentProjectsView from "./components/Company/StudentProjectsView";



function App() {

  return (
   <div>
    <Routes>
  
      <Route  // comman pages
        path="/"
        element={
          <>
            <Header />
            <Homepage />
            <Footer/>
          </>
        }
      />
      
      <Route path="/home" element={
        <>
          <Header/>
            <Homepage />
            <Footer/>
        </>
      } />

      <Route path="/aboutus" element={
        <>
          <Header/>
          <AboutUs/>
          <Footer/>
        </>
      } />
      <Route path="/contact" element={
        <>
          <Header/>
          <ContactUs/>
          <Footer/>
        </>
      } />

      <Route path="/feedback" element={
        <>
          <Header/>
          <Feedback/>
          <Footer/>
        </>
      } />
      <Route path="/privacy" element={
        <>
          <Header/>
          
          <PrivacyPolicy/>
          <Footer/>
        </>
      } />
      <Route path="/terms" element={
        <>
          <Header/>
          <TermsCondition/>
          <Footer/>
        </>
      } />

    
    <Route path="/login" element={ //authentication pages
      <LoginPage />
    } />  
    <Route path="/forgot-password" element={<ForgotPassword/>} />
    <Route path="/reset-password" element={<ResetPassword/>} />
    <Route path="/change-password" element={<ChangePassword/>} />

    <Route path="/registration" element={<Registration/>} />
    <Route path="/studentprofile" element={<StudentProfile/>} />
    <Route path="/companyprofilecreate" element={<Profile/>} />


    <Route                 //admin panel pages
        path="/dashboard"
        element={
          <>
            <LogoHead />
            <AdminHeader />
            <div className="content-container">
              <AdDashboard />
            </div>
          </>
        }
    />
      <Route path="/internship" element={
        <>
        <LogoHead/>
          <AdminHeader/>
          <Internship />
        </>
      } />

      <Route path="/feedback-display" element={
        <>
        <LogoHead/>
          <AdminHeader/>
          <FeedbackDisplay/>
        </>
      } />

      <Route path="/company" element={
        <>
          <LogoHead />
          <AdminHeader/>
          <Company/>
        </>
      }/>

      <Route path="/student" element={
        <>
          <LogoHead/>
          <AdminHeader />
          <Students />
        </>
      } />
      
      {/* Reports */}

      <Route path="/application-report" element={
        <>
          <LogoHead/>
          <AdminHeader/>
          <ApplicationReport/>
        </>
      } />

      <Route path="/student-report" element={
        <>
          <LogoHead/>
          <AdminHeader/>
          <StudentReport/>
        </>
      } />
      <Route path="/company-report" element={
        <>
          <LogoHead/>
          <AdminHeader/>
          <CompanyReport/>
        </>
      } />
       <Route path="/company-internships/:id" element={
        <>
          <LogoHead/>
          <AdminHeader/>
          <CompanyInternships/>
        </>
      } />
      <Route path="/feedback-report" element={
        <>
          <LogoHead/>
          <AdminHeader />
          <FeedbackReport/>
        </>
      } />
      <Route path="/contactus-report" element={
        <>
          <LogoHead/>
          <AdminHeader />
          <ContactusReport/>
        </>
      } />



      <Route path="/companyDashboard"    //company pages
      element={
        <>
          <CompanyHeader/>
          <CompanyDashboard/>
        </>
      } />
      <Route path="/companyprofile"    
      element={
        <>
          <CompanyHeader/>
          <CompanyProfile/>
        </>
      } />
      <Route path="/companyprofile/edit"    
      element={
        <>
          <CompanyHeader/>
          <ProfileEdit/>
        </>
      } />

     
      <Route path="/companyinternship" element={
        <>
          <CompanyHeader/>
          <CompanyInternship/> 
        </>
      } />

      <Route path="/companyapplications" element={
        <>
          <CompanyHeader/>
          <Applications/>
        </>
      } />
      <Route path="/add-internship" element={
        <>
          <CompanyHeader/>
          <AddInternship/>
        </>
      } />

      <Route path="/edit-internship/:internship_id" element={
        <>
          <CompanyHeader/>
          <EditInternship/>
        </>
      }/>
      <Route
        path="/company/student-projects/:studentId" element={
        <>
          <CompanyHeader/>
          <StudentProjectsView />
        </>
        }
      />



      <Route path="/studentDashboard"     //Student Pages
       element={
        <>
        <StudentHeader/>
          <StudentDashboard/>
        </>
      } />
      <Route
        path="/showcompany"
        element={
          <>
            <StudentHeader />
            <CompanyList />
          </>
        }
      />
      <Route
        path="/manageStudentProfile"
        element={
          <>
            <StudentHeader />
            <ManageStudentProfile/>
          </>
        }
      />
     <Route path="/internships/:id" element={
          <>
            <StudentHeader />
            <InternshipPage />
          </>
      } />
      <Route path="/application" element={
          <>
            <StudentHeader/>
            <Application/>
          </>
      } />
      <Route path="/apply/:internId" element={
        <ApplyInternship/>
      } />
      <Route path="/student/projects" element={
         <>
            <StudentHeader/>
            <StudentProject/>
          </>
      } />

    </Routes>
   </div>
  );
}

export default App;

import profile1Img from "../assets/profile1.jpg"
import profile2Img from "../assets/profile2.jpg"
import profile3Img from "../assets/profile3.jpg"
import profile4Img from "../assets/profile4.jpg"
import profile5Img from "../assets/profile5.webp"
import profile6Img from "../assets/profile6.jpg"
import profile7Img from "../assets/profile7.jpg"
import profile8Img from "../assets/profile8.jpg"
import heroImg from "../assets/hero.jpg";
import work1Img from "../assets/work1.jpg"
import work2Img from "../assets/work2.jpg"
import work3Img from "../assets/work3.jpg"
import work4Img from "../assets/work4.jpg"
import work5Img from "../assets/work5.jpg"
import work6Img from "../assets/work6.jpg"


import { FaBullhorn, FaCode, FaMobileAlt, FaPaintBrush } from "react-icons/fa"

export const assets = {
    profile1Img,
    profile2Img,
    profile3Img,
    profile4Img,
    profile5Img,
    profile6Img,
    profile7Img,
    profile8Img,
    heroImg,
    work1Img,
    work2Img,
    work3Img,
    work4Img,
    work5Img,
    work6Img
}

export const team = [
    {
        image: profile1Img,
        name: 'Ryan Mitchell',
        designation:'Founder & CEO'
    }
    , {
        image: profile2Img,
        name: "Olivia Brooks",
        designation:"Co-Founder"
    }
    , {
        image: profile3Img,
        name: "Daniel Woods",
        designation:"Performance Ads Manager"
    }
    , {
        image: profile4Img,
        name: "Sophia Lee",
        designation:"Vice President"
    }
    , {
        image: profile5Img,
        name: "Michael Brown",
        designation:"Managing Director"
    }
    , {
        image: profile6Img,
        name: "Emma Wilson",
        designation:"Graphic Designer"
    }
    , {
        image: profile7Img,
        name: "James Anderson",
        designation:"Operations Manager"
    }
    , {
        image: profile8Img,
        name: "Lucas Martin",
        designation:"Digital Advertising Specialist"
    }
]


export const serivices = [
    {
        id: 1,
        icon: FaCode,
        title: "Web Development",
        description:"We build secure, fast, and responsive websites tailored to your business goals."
    }
    , {
        id: 2,
        icon:FaPaintBrush,
       title: "Graphic Design",
         description:"Creative visuals that reflect your brand identity and leave a lasting impression."
    }
    , {
        id: 3,
        icon: FaBullhorn,
        title: "Digital Marketing",
        description:"Data-driven strategies to boost your online visibility and conversions."
    }
    , {
        id: 4,
        icon: FaMobileAlt,
        title: "Mobile App Development",
        description:"High-quality mobile applications designed for performance and scalability."
    }
]

export const workItems = [
    {
        id: 1,
        image: work1Img,
        title: "E-commerce Platform",
        description:"Designed a scalable and mobile-first online store with advanced features."
    }
    ,
    {
        id: 2,
        image: work2Img,
        title: "Social Media Growth Campaign",
        description:"Executed a 90-day marketing strategy that increased brand engagement."
    }
     ,
    {
        id: 3,
        image: work3Img,
        title: "Health & Wellness App",
        description:"Developed a fitness and workout tracking web application."
    }
     ,
    {
        id: 4,
        image: work4Img,
        title: "Natural Beauty Brand",
        description:"Created full branding including logo, packaging, and visual identity."
    }
     ,
    {
        id: 5,
        image: work5Img,
        title: "B2B CRM System",
        description:"Built a customized CRM to manage leads, sales reports, and analytics."
    }
     ,
    {
        id: 6,
        image: work6Img,
        title: "Education Website Revamp",
        description:"Redesigned and optimized a learning institute’s website for better UX."
    }
]
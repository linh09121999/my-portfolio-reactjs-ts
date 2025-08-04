import { createContext, useContext, useState, useRef, useEffect } from "react";
import type { ReactNode, JSX } from "react";
import { useMediaQuery } from "@mui/material"
import { FaLink, FaAngleDoubleUp, FaFacebook, FaGithub, FaTelegram, FaUser, FaBirthdayCake, FaTransgender, FaCamera, FaUniversity, FaMapMarkerAlt, FaTools, FaStarHalfAlt, FaLightbulb, FaUsers, FaPaintBrush, FaSyncAlt } from "react-icons/fa";
import {FaBriefcase, FaGraduationCap, FaCodeBranch } from "react-icons/fa6";
import { ImPhone } from "react-icons/im";
import { GrMail } from "react-icons/gr";

import avataImg from '../assets/image/avata/avata1.jpg'

import kld1 from '../assets/image/imgProject/KLD/login.png'
import kld2 from '../assets/image/imgProject/KLD/kiemduyet.png'
import kld3 from '../assets/image/imgProject/KLD/edit.png'

import scan1 from '../assets/image/imgProject/Scan/login.png'
import scan2 from '../assets/image/imgProject/Scan/img1.png'
import scan3 from '../assets/image/imgProject/Scan/img2.png'

import report2 from '../assets/image/imgProject/DTAReport/img1.png'
import report3 from '../assets/image/imgProject/DTAReport/img2.png'

import "../assets/css/index.css"
import type { Target } from "inspector/promises";

export interface Icon {
    iconEmail: JSX.Element;
    iconPhone: JSX.Element;
    iconBackToTop: JSX.Element;
    iconMap: JSX.Element;
    iconCamera: JSX.Element;
    iconLink: JSX.Element
}

const defaultIcon: Icon = {
    iconEmail: <GrMail className='icon-contact' />,
    iconPhone: <ImPhone className='icon-contact' />,
    iconMap: <FaMapMarkerAlt className='icon-contact' />,
    iconCamera: <FaCamera />,
    iconBackToTop: <FaAngleDoubleUp />,
    iconLink: <FaLink className='icon-contact' />
}

export interface Page {
    id: string;
    icon: JSX.Element;
    label: string;
}

const defaultPage: Page[] = [
    {
        id: "intro",
        icon: <FaUser />,
        label: "Giới thiệu",
    },
    {
        id: "experience",
        icon: < FaBriefcase />,
        label: "Kinh nghiệm",
    },
    {
        id: "education",
        icon: < FaGraduationCap className="text-[24pt]" />,
        label: "Học vấn",
    },
    {
        id: "projects",
        icon: < FaCodeBranch />,
        label: "Dự án",
    },
    {
        id: "strengths",
        icon: < FaStarHalfAlt />,
        label: "Điểm mạnh",
    },
]

export interface UserInfo {
    username: string;
    email: string;
    phone: string;
    address: string;
    addressDetail: string;
    avatar: string;
    job: string;
}

const defaultUserInfo: UserInfo = {
    username: "Cao Thị Thùy Linh",
    email: "linhct020328@gmail.com",
    phone: "0962 059 262",
    address: "Hà Nội",
    addressDetail: "Thôn Nỏ Bạn, xã Hồng Vân, Hà Nội",
    avatar: avataImg,
    job: 'Frontend Developer',
}

export interface ContentInfo {
    id: number;
    icon: JSX.Element;
    desc: string;
}

const defaultContentInfo: ContentInfo[] = [
    {
        id: 0,
        icon: <FaBirthdayCake className='icon-contact' />,
        desc: '09/12/1999'
    },
    {
        id: 1,
        icon: <FaTransgender className='icon-contact' />,
        desc: 'Nữ'
    },
    {
        id: 2,
        icon: <FaMapMarkerAlt className='icon-contact' />,
        desc: 'Thôn Nỏ Bạn, xã Hồng Vân, Hà Nội'
    },
]

export interface UserInfoDetail {
    title: string;
    content: ContentInfo[];
}

const defaultUserInfoDetail: UserInfoDetail[] = [
    {
        title: 'Thông tin cá nhân',
        content: defaultContentInfo
    }
]

export interface ContentTarget {
    id: number;
    time: string;
    content: string[]
}

const defaultContentTarget: ContentTarget[] = [
    {
        id: 0,
        time: "2028",
        content: ["Senior Frontend"],
    },
    {
        id: 1,
        time: "2027",
        content: ["Thành thạo các framework khác"],
    },
    {
        id: 2,
        time: "2026",
        content: ["Master UX/UI Design", "Thành thạo React 18"],
    }
]

export interface Target {
    title: string;
    content: ContentTarget[]
}

const defaultTarget: Target[] = [
    {
        title: 'Mục tiêu nghề nghiệp',
        content: defaultContentTarget
    }
]

export interface ContentSkill {
    id: number;
    ratio: number;
    title: string;
}

const defaultContentSkill: ContentSkill[] = [
    {
        id: 0,
        ratio: 85,
        title: "ReactJS"
    },
    {
        id: 1,
        ratio: 85,
        title: "JavaScript"
    },
    {
        id: 2,
        ratio: 85,
        title: "HTML+ Tailwind"
    },
    {
        id: 3,
        ratio: 80,
        title: "Illustrator"
    },
    {
        id: 4,
        ratio: 85,
        title: "Responsive Design"
    },
    {
        id: 5,
        ratio: 80,
        title: "QT Designer"
    }
]

export interface Skill {
    title: string;
    content: ContentSkill[]
}

const defaultSkill: Skill[] = [
    {
        title: "Kỹ năng chuyên môn",
        content: defaultContentSkill
    }
]

export interface ContentContext {
    id: number;
    content: string;
    icon: JSX.Element
}

const defaultContentContext: ContentContext[] = [
    {
        id: 0,
        icon: <FaFacebook className='icon-contact' />,
        content: "facebook.com/ThuyLinh.09121999"
    },
    {
        id: 1,
        icon: <FaGithub className='icon-contact' />,
        content: "github.com/linh09121999"
    },
    {
        id: 2,
        icon: <FaTelegram className='icon-contact' />,
        content: "0962 059 262"
    }
]

export interface Contact {
    title: string;
    content: ContentContext[]
}

const defaultContact: Contact[] = [
    {
        title: "Kết nối với tôi",
        content: defaultContentContext
    }
]

export interface Introduction {
    id: string;
    title: string;
    content: string[];
    icon: JSX.Element
}

const defaultIntroduction: Introduction[] = [
    {
        id: "intro",
        title: "Giới thiệu",
        content: [
            "Tôi là một Frontend Developer với niềm đam mê tạo ra những giao diện web đẹp mắt và trải nghiệm người dùng mượt mà. Với nền tảng vững chắc về ReactJS và khả năng thiết kế UI bằng Illustrator, tôi luôn hướng tới việc xây dựng các sản phẩm chất lượng cao.",
            "Tôi đặc biệt quan tâm đến việc tối ưu trải nghiệm người dùng và đảm bảo giao diện hoạt động tốt trên mọi thiết bị. Khả năng kết hợp giữa tư duy thiết kế và kỹ năng lập trình giúp tôi tạo ra những sản phẩm cân bằng giữa thẩm mỹ và chức năng."
        ],
        icon: <FaUser className='section-icon' />
    }
]

export interface ExperienceContext {
    id: number;
    time: string;
    title: string;
    link: string;
    company: string;
    description: string;
    roleTitle: string;
    role: string;
    skillTitle: string;
    skills: string[];
    contentTitle: string;
    content: string[];
}

const defaultExperienceContext: ExperienceContext[] = [
    {
        id: 0,
        time: "02/2025 - 07/2025",
        title: "Frontend Developer & Web Designer (Fresher)",
        link: "https://tecapro.com.vn/",
        company: "Công ty TNHH Một thành viên ứng dụng kỹ thuật và sản xuất (Tecapro)",
        description: "Thiết kế và phát triển giao diện cho các hệ thống nội bộ của Ủy Ban Kiểm Tra Trung Ương",
        roleTitle: "Vai trò",
        role: "Thiết kế giao diện & lập trình giao diện",
        skillTitle: "Công nghệ",
        skills: ["ReactJS", "JavaScript", "HTML5/CSS3", "Illustrator"],
        contentTitle: "Nhiệm vụ và thành tựu",
        content: [
            "Thiết kế giao diện hệ thống quản lý hồ sơ Scan và hệ thống quản lý cơ sở dữ liệu thi hành kỷ luật Đảng bằng Illustrator",
            "Phát triển giao diện hoàn chỉnh bằng ReactJS, tối ưu hiển thị responsive trên nhiều thiết bị",
            `Tối ưu trải nghiệm người dùng (UX), giúp tăng 30% hiệu suất làm việc, thân thiện với cán bộ sử dụng`,
            "Làm việc nhóm 4 người theo quy trình Agile"
        ]
    },
    // {
    //     id: 1,
    //     time: "02/2022 - 07/2022",
    //     title: "Sinh viên",
    //     company: "Học viện Kỹ thuật Mật mã",
    //     link: "https://actvn.edu.vn/",
    //     description: "Xây dựng và phát triển các dự án thực tế, các bài tập lớn, đồ án tốt nghiệp",
    //     roleTitle: "Vai trò",
    //     role: "Xây dựng và phát triển phần mềm",
    //     skillTitle: "Công nghệ",
    //     skills: ["Python", "C", "QT Desginer"],
    //     contentTitle: "Nhiệm vụ và thành tựu",
    //     content: [
    //         "Thiết kế, thi công hệ thống chống trộm thông minh",
    //         "Phát triển hệ thống IoT dựa trên Thingsboard",
    //         "Điều khiển Robot car",
    //         "Xây dựng hệ thống tín hiệu đèn giao thông",
    //     ]
    // },
]

export interface Experience {
    id: string;
    title: string;
    icon: JSX.Element;
    content: ExperienceContext[];
}

const defaultExperience: Experience[] = [
    {
        id: "experience",
        title: "Kinh nghiệm làm việc",
        icon: < FaBriefcase className='section-icon' />,
        content: defaultExperienceContext
    }
]

export interface EducationContext {
    icon: JSX.Element;
    university: string;
    degree: string;
    interval: string;
    graduated: string;
    graduationProject: string;
}

const defaultEducationContext: EducationContext[] = [
    {
        icon: <FaUniversity />,
        university: "Học viện Kỹ thuật Mật mã",
        degree: "Kỹ sư Công nghệ thông tin",
        interval: "2017 - 2022",
        graduated: "Tốt nghiệp chuyên ngành Công nghệ thông tin với điểm trung bình 3.0/4.0.",
        graduationProject: `Đồ án tốt nghiệp: "Hệ thống chống trộm thông minh" sử dụng ngôn ngữ Python và C, đạt điểm A`,
    }
]

export interface Education {
    id: string;
    title: string;
    icon: JSX.Element;
    content: EducationContext[];
}

const defaultEducation: Education[] = [
    {
        id: "education",
        title: "Học vấn",
        icon: < FaGraduationCap className='section-icon' />,
        content: defaultEducationContext
    }
]

export interface ProjectContext {
    id: number
    imgSlider: string[];
    title: string;
    content: string;
    skills: string[];
    link: string;
    linkTitle: string;
}

const defaultProjectContext: ProjectContext[] = [
    {
        id: 0,
        imgSlider: [kld1, kld2, kld3],
        title: "Cơ sở dữ liệu thi hành kỷ luật Đảng",
        content: "Thiết kế và phát triển giao diện hệ thống quản lý cơ sở dữ liệu kỷ luật Đảng cho Ủy Ban Kiểm Tra Trung Ương, hỗ trợ quản lý thông tin của hơn 10,000 đảng viên.",
        skills: ["ReactJS", "JavaScript", "HTML+ Tailwind", "Illustrator"],
        link: "https://ubkttw-qdkl.teca.vn/",
        linkTitle: "https://ubkttw-qdkl.teca.vn/"
    },
    {
        id: 1,
        imgSlider: [scan1, scan2, scan3],
        title: "Hệ thống quản lý hồ sơ Scan",
        content: "Xây dựng giao diện người dùng cho hệ thống quản lý tài liệu scan tại Ủy Ban Kiểm Tra Trung Ương",
        skills: ["ReactJS", "JavaScript", "HTML+ Tailwind", "Illustrator"],
        link: "! Bảo mật do website chưa công khai",
        linkTitle: "! Bảo mật do website chưa công khai"
    },
    {
        id: 2,
        imgSlider: [report2, report3],
        title: "Báo cáo đối soát dịch vụ DTA",
        content: "Xây dựng giao diện người dùng cho hệ thống báo cáo đối soát dịch vụ DTA.",
        skills: ["ReactJS", "JavaScript", "HTML+ Tailwind", "Illustrator"],
        link: "https://dta.ai.vn/",
        linkTitle: "https://dta.ai.vn/"
    },
    // {
    //     imgSlider: [],
    //     title: "Hệ thống chống trộm thông minh",
    //     content: "Xây dựng hệ thống chống trộm thông minh có nhận diện khuôn mặt, cảnh báo có người lạ về thiết bị di động.",
    //     skills: ["Python", "C"]
    // }
]

export interface Project {
    id: string;
    title: string;
    icon: JSX.Element;
    content: ProjectContext[];
}

const defaultProject: Project[] = [
    {
        id: "projects",
        title: "Dự án tiêu biểu",
        icon: < FaCodeBranch className='section-icon' />,
        content: defaultProjectContext
    }
]

export interface Breakpoint {
    max: number;
    min: number;
}

export interface ResponsiveConfig {
    [key: string]: {
        breakpoint: Breakpoint;
        items: number;
        slidesToSlide: number;
    };
}

const defaultResponsiveConfig: ResponsiveConfig = {
    superLargeDesktop: {
        breakpoint: { max: 4000, min: 1024 },
        items: 1, //so slider hien thi
        slidesToSlide: 1
    },
    desktop: {
        breakpoint: { max: 1024, min: 768 },
        items: 1,
        slidesToSlide: 1
    },
    tablet: {
        breakpoint: { max: 768, min: 464 },
        items: 1,
        slidesToSlide: 1
    },
    mobile: {
        breakpoint: { max: 464, min: 0 },
        items: 1,
        slidesToSlide: 1
    }
}

export interface StrengthContext {
    id: number
    icon: JSX.Element;
    title: string;
    desc: string;
}

const defaultStrengthContext: StrengthContext[] = [
    {
        id: 0,
        icon: <FaLightbulb size={24} />,
        title: "Tinh thần học hỏi",
        desc: "Chủ động tìm hiểu công nghệ mới, luôn cải tiến kỹ năng.",
    },
    {
        id: 1,
        icon: <FaUsers size={24} />,
        title: "Làm việc nhóm",
        desc: "Hợp tác tốt, từng tham gia nhiều dự án nhóm hiệu quả.",
    },
    {
        id: 2,
        icon: <FaPaintBrush size={24} />,
        title: "Đam mê thiết kế",
        desc: "Yêu thích giao diện đẹp, chú trọng trải nghiệm người dùng.",
    },
    {
        id: 3,
        icon: <FaSyncAlt size={24} />,
        title: "Khả năng thích nghi",
        desc: "Nhanh chóng làm quen với môi trường mới và thay đổi trong công việc.",
    },
]

export interface Strength {
    id: string;
    title: string;
    icon: JSX.Element;
    content: StrengthContext[];
}

const defaultStrength: Strength[] = [
    {
        id: "strengths",
        title: "Điểm mạnh",
        icon: < FaStarHalfAlt className='section-icon' />,
        content: defaultStrengthContext,
    }
]

export interface GlobalState {
    icon: Icon;
    pages: Page[];
    userInfo: UserInfo;
    isMobile: boolean;
    isMobile490: boolean;
    isW992: boolean;
    isMobileDevice: boolean;
    refs: Record<string, React.RefObject<HTMLDivElement | null>>;
    selectNav: number;
    setSelectNav: (index: number) => void;
    selectBottomNavigations: string;
    setSelectBottomNavigations: (index: string) => void;
    scrollTo: (id: string) => void;
    offset: number;
    footerText: string;
    yearFull: number;
    gmailUrl: string;
    mapUrl: string;
    userIntroDetail: UserInfoDetail[];
    target: Target[];
    skill: Skill[];
    contact: Contact[];
    introduction: Introduction[];
    experience: Experience[];
    education: Education[];
    project: Project[];
    responsive: ResponsiveConfig;
    strengths: Strength[];
}

const GlobalContext = createContext<GlobalState | undefined>(undefined);

export const GlobalProvider = ({ children }: { children: ReactNode }) => {
    const isMobile = useMediaQuery("(max-width:768px)");
    const isMobile490 = useMediaQuery("(max-width:490)");
    const isW992 = useMediaQuery("(max-width:992px)");
    const isMobileDevice = /iPhone|Android|iPad|iPod/i.test(navigator.userAgent);

    const refs: Record<string, React.RefObject<HTMLDivElement | null>> = {};

    defaultPage.forEach((page) => {
        refs[page.id] = useRef<HTMLDivElement | null>(null);
    });

    const offset = isMobile ? 20 : 80;

    const [selectNav, setSelectNav] = useState<number>(0);
    const [selectBottomNavigations, setSelectBottomNavigations] = useState<string>("intro");

    const scrollTo = (id: string) => {
        const element = refs[id]?.current;
        if (element) {
            const y = element.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top: y, behavior: "smooth" });
        }
    };

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;

            defaultPage.forEach((page, index) => {
                const el = refs[page.id]?.current;
                if (!el) return;

                const offsetTop = el.offsetTop;
                const offsetHeight = el.offsetHeight;

                if (
                    scrollY >= offsetTop - offset &&
                    scrollY < offsetTop + offsetHeight - offset
                ) {
                    setSelectNav(index);
                }
            });
        };

        const handleScrollMobile = () => {
            const scrollY = window.scrollY;

            defaultPage.forEach((page, index) => {
                const el = refs[page.id]?.current;
                if (!el) return;

                const offsetTop = el.offsetTop;
                const offsetHeight = el.offsetHeight;

                if (
                    scrollY >= offsetTop - offset &&
                    scrollY < offsetTop + offsetHeight - offset
                ) {
                    setSelectBottomNavigations(page.id);
                }
            });
        };

        const scrollHandler = isMobile ? handleScrollMobile : handleScroll;

        window.addEventListener('scroll', scrollHandler);

        return () => {
            window.removeEventListener('scroll', scrollHandler);
        };
    }, [refs]);

    const footerText = "Tất cả quyền được bảo lưu"

    const yearFull = new Date().getFullYear()

    const textSubject: string = "Chào bạn"
    const textBody: string = "Tôi muốn liên hệ với bạn qua email này."

    const subject: string = encodeURIComponent(textSubject);
    const body: string = encodeURIComponent(textBody);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${defaultUserInfo.email}&su=${subject}&body=${body}`;

    const encodedAddress: string = encodeURIComponent(defaultUserInfo.addressDetail);
    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`

    const value = {
        icon: defaultIcon,
        isMobile,
        isMobile490,
        isW992,
        isMobileDevice,
        pages: defaultPage,
        selectNav,
        setSelectNav,
        scrollTo,
        refs,
        offset,
        userInfo: defaultUserInfo,
        footerText,
        yearFull,
        gmailUrl,
        mapUrl,
        setSelectBottomNavigations,
        selectBottomNavigations,
        userIntroDetail: defaultUserInfoDetail,
        target: defaultTarget,
        contact: defaultContact,
        skill: defaultSkill,
        introduction: defaultIntroduction,
        experience: defaultExperience,
        education: defaultEducation,
        project: defaultProject,
        responsive: defaultResponsiveConfig,
        strengths: defaultStrength
    }

    return (
        <GlobalContext.Provider value={value}>
            {children}
        </GlobalContext.Provider>
    );
};

// Custom hook for convenience
export const useGlobal = () => {
    const context = useContext(GlobalContext);
    if (!context) {
        throw new Error("useGlobal must be used within a GlobalProvider");
    }
    return context;
};
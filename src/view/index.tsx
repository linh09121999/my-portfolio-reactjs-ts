import React from "react";
import { useGlobal } from '../context/GlobalContext';
import { Box, LinearProgress, Card, CardContent, Typography } from '@mui/material';
import ProjectSlider from "./projectSlider";

const Portfolio: React.FC = () => {

    const sxProgress = {
        height: '10px',
        borderRadius: '5px',
        background: "var(--border)",
        boxShadow: "inset 0 1px 3px rgba(0, 0, 0, 0.1)",
        ".MuiLinearProgress-bar": {
            backgroundImage: "var(--gradient-primary)",
            borderRadius: '5px',
            transition: "width 1.5s ease-out"
        },
    }

    const sxFormControl = {
        margin: '0px !important',
        '& .MuiFormControl-root': {
            margin: '0px !important',
        }
    }

    const sxCard = {
        display: "flex",
        alignItems: "flex-start",
        gap: 2,
        p: 2,
        borderRadius: 2,
        border: 'none',
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        transition: "all 0.3s",
        "&:hover": {
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            transform: "translateY(-2px)",
        },
    }

    const sxCardContent = {
        p: 0,
        "&:last-child": {
            paddingBottom: 0,
        }
    }

    const sxBoxCard = {
        color: 'var(--color-green-500)',
    }

    const sxTypography1 = {
        color: 'var(--color-green-500)',
        fontWeight: 'bold',
        fontSize: '21PX'
    }

    const sxTypography2 = {
        color: 'var(--text-medium)'
    }

    const { refs, isW992, userIntroDetail, target, skill, contact, introduction, experience, education, project, strengths } = useGlobal();

    return (
        <div className="bg-white/90 py-[20px]" >
            <div className="md:max-w-[1500px] md:mx-auto md:py-[10px] md:px-[20px] md:relative">
                <div className={`grid ${isW992 ? "grid-cols-1" : "grid-cols-[450px_1fr]"}  gap-8`}>
                    {/* thong tin ca nhan */}
                    <aside className={` h-fit grid grid-cols-1 gap-8 top-offset ${isW992 ? "static order-2" : "sticky"}`}>
                        {userIntroDetail.map((intro, id) => (
                            <div key={id}
                                className="grid gap-4 bg-white/90 rounded-[12px] p-[25px] shadow-sm border-[1px] border-solid border-gray-100 backdrop-blur-[4px] transition-all duration-300 hover:bg-white hover:translate-y-[-5px] hover:shadow-md">
                                <h3 className="relative text-green-500 text-[21px] font-bold pb-[10px] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-green-500/10">{intro.title}</h3>
                                {intro.content.map((item) => (
                                    <div className="flex gap-[8px] items-center text-[18px]" key={item.id}>
                                        {item.icon}
                                        <p>{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        ))}
                        {/* muc tieu nghe nghiep */}
                        {target.map((target, id) => (
                            <div key={id} className="grid gap-4 bg-white/90 rounded-[12px] p-[25px] shadow-sm border-[1px] border-solid border-gray-100 backdrop-blur-[4px] transition-all duration-300 hover:bg-white hover:translate-y-[-5px] hover:shadow-md">
                                <h3 className="relative text-green-500 text-[21px] font-bold pb-[10px] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-green-500/10">{target.title}</h3>
                                <div className="grid grid-cols-1 gap-6 relative pl-[40px] before:absolute before:left-[5px] before:top-0 before:h-full before:w-[3px] before:rounded-[3px] before:bg-gradient-to-b before:from-black before:to-green-500" >
                                    {target.content.map((item) => (
                                        <div key={item.id}
                                            className="relative bg-white p-[20px] rounded-[8px] shadow-sm transition-all duration-300 hover:translate-x-[5px] hover:shadow-md before:absolute before:left-[-8px] before:top-[26px] before:size-[16px] before:rounded-full before:bg-green-500 before:border-[3px] before:border-solid before:border-white before:shadow-green-500 before:shadow-xs">
                                            <div className="font-bold mb-[8px] text-[18px]">{item.time}</div>
                                            {item.content.map((cn, index) => (
                                                <ul className="relative text-[18px] list-inside" key={index}>
                                                    <li>{cn}</li>
                                                </ul>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                        {/* ky nang */}
                        {skill.map((sk, id) => (
                            <div key={id} className="grid gap-4 bg-white/90 rounded-[12px] p-[25px] shadow-sm border-[1px] border-solid border-gray-100 backdrop-blur-[4px] transition-all duration-300 hover:bg-white hover:translate-y-[-5px] hover:shadow-md">
                                <h3 className="relative text-green-500 text-[21px] font-bold pb-[10px] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-green-500/10">{sk.title}</h3>
                                <div className="grid gap-4 self-start">
                                    {sk.content.map((item) => (
                                        <div className='grid gap-1' key={item.id}>
                                            <div className='flex items-center justify-between '>
                                                <span className="font-bold text-[18px]">{item.title}</span>
                                                <span className="font-bold text-[18px]">{item.ratio}%</span>
                                            </div>
                                            <Box sx={sxFormControl}>
                                                <LinearProgress sx={sxProgress}
                                                    variant="determinate" value={item.ratio} />
                                            </Box>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                        {/* ket noi */}
                        {contact.map((ct, id) => (
                            <div key={id} className="grid gap-4 bg-white/90 rounded-[12px] p-[25px] shadow-sm border-[1px] border-solid border-gray-100 backdrop-blur-[4px] transition-all duration-300 hover:bg-white hover:translate-y-[-5px] hover:shadow-md">
                                <h3 className="relative text-green-500 text-[21px] font-bold pb-[10px] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-green-500/10">{ct.title}</h3>
                                {ct.content.map((item) => (
                                    <div className="flex gap-[8px] items-center text-[18px]" key={item.id}>
                                        {item.icon}
                                        <p>{item.content}</p>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </aside>
                    <main className='grid grid-cols-1 gap-8'>
                        {/* gioi thieu */}
                        {introduction.map((intro, id) => (
                            <section ref={refs[intro.id]} key={id} className="grid gap-6 bg-white/90 rounded-[12px] p-[30px] shadow-sm border-[1px] border-solid border-gray-100 transition-all duration-300 backdrop-blur-[4px] hover:bg-white hover:shadow-md">
                                <div className="flex justify-between items-center">
                                    <h2 className="font-bold text-[26px] relative after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[4px] after:rounded-[2px] after:bg-gradient-to-r after:from-black after:to-green-500 ">
                                        {intro.title}
                                    </h2>
                                    {intro.icon}
                                </div>
                                <div className="text-[18px] leading-[1.8]">
                                    {intro.content.map((item, index) => (
                                        <p key={index}>{item}</p>
                                    ))}
                                </div>
                            </section>
                        ))}
                        {/* kinh nghiem lam viec */}
                        {experience.map((ex, id) => (
                            <section ref={refs[ex.id]} key={id} className="grid gap-6 bg-white/90 rounded-[12px] p-[30px] shadow-sm border-[1px] border-solid border-gray-100 transition-all duration-300 backdrop-blur-[4px] hover:bg-white hover:shadow-md">
                                <div className="flex justify-between items-center">
                                    <h2 className="font-bold text-[26px] relative after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[4px] after:rounded-[2px] after:bg-gradient-to-r after:from-black after:to-green-500 ">
                                        {ex.title}
                                    </h2>
                                    {ex.icon}
                                </div>
                                <div className="grid grid-cols-1 gap-6 relative pl-[40px] before:absolute before:left-[5px] before:top-0 before:h-full before:w-[3px] before:rounded-[3px] before:bg-gradient-to-b before:from-black before:to-green-500">
                                    {ex.content.map((item) => (
                                        <div className="grid grid-cols-1 gap-4 relative bg-white p-[20px] rounded-[8px] shadow-sm transition-all duration-300 hover:translate-x-[5px] hover:shadow-md before:absolute before:left-[-8px] before:top-[26px] before:size-[16px] before:rounded-full before:bg-green-500 before:border-[3px] before:border-solid before:border-white before:shadow-green-500 before:shadow-xs"
                                            key={item.id}>
                                            <div className="font-bold text-[18px]">
                                                {item.time}
                                            </div>
                                            <h3 className="font-bold text-[21px] text-green-500">{item.title}</h3>
                                            <span className="S text-[18px] font-bold"><a title={item.link} href={item.link}>{item.company}</a></span>
                                            <div className="text-[18px] leading-[1.8] grid grid-cols-1 gap-4">
                                                <p className="bg-green-500/8 p-[12px] rounded-[8px] text-[18px] leading-[1.7] border-l-[3px] border-l-sold border-l-green-500"><strong>{item.description}</strong></p>
                                                <div className=' flex flex-wrap gap-2 items-center text-[18px]'>
                                                    <strong className="text-green-500 fles items-center before:inline-block before:size-[10px] before:bg-green-500 before:mr-[10px] before:rounded-full">{item.roleTitle}: </strong>
                                                    {item.role}
                                                </div>
                                                <div className=' grid grid-cols-1 gap-2 items-center'>
                                                    <strong className=" text-green-500 fles items-center before:inline-block before:size-[10px] before:bg-green-500 before:mr-[10px] before:rounded-full">{item.skillTitle}: </strong>
                                                    <div className='flex flex-wrap gap-2 items-center ml-[20px]'>
                                                        {item.skills.map(sk => (
                                                            <span className='bg-green-500/10 text-green-500 px-[14px] py-[6px] text-[16px] transition-all duration-200 rounded-[20px] border-[1px] border-sold border-green-500/20 hover:bg-green-500 hover:text-white hover:translate-y-[-2px]' key={sk}>{sk}</span>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className=' grid gap-2 items-center text-[18px]'>
                                                    <strong className="text-green-500 fles items-center before:inline-block before:size-[10px] before:bg-green-500 before:mr-[10px] before:rounded-full">{item.contentTitle}: </strong>

                                                    {item.content.map((cn, index) => (
                                                        <ul className="relative pl-[25px]" key={index}>
                                                            <li className="before:content-['▹'] before:text-green-500 before:inline-block before:w-[1em] before:ml-[-1em]">{cn}</li>
                                                        </ul>
                                                    ))}

                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                            </section>
                        ))}
                        {/* hoc van */}
                        {education.map((ed, id) => (
                            <section ref={refs[ed.id]} key={id} className="grid gap-6 bg-white/90 rounded-[12px] p-[30px] shadow-sm border-[1px] border-solid border-gray-100 transition-all duration-300 backdrop-blur-[4px] hover:bg-white hover:shadow-md">
                                <div className="flex justify-between items-center">
                                    <h2 className="font-bold text-[26px] relative after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[4px] after:rounded-[2px] after:bg-gradient-to-r after:from-black after:to-green-500 ">
                                        {ed.title}
                                    </h2>
                                    {ed.icon}
                                </div>
                                {ed.content.map((ct, id1) => (
                                    <div key={id1} className="flex gap-4 bg-white p-[20px] rounded-p-[8px] shadow-sm transition-all duration-300 hover:translate-y-[-5px] hover:shadow-md">
                                        <div className="size-[60px] bg-green-500/10 rounded-full flex items-center justify-center text-green-500 text-[1.5rem]">
                                            {ct.icon}
                                        </div>
                                        <div className="flex-1">
                                            <div className="font-bold mb-[5px] text-[21px]">{ct.degree}</div>
                                            <span className="text-green-500 mb-[5px] block text-[18px]">{ct.university}</span>
                                            <span className="text-[18px] mb-[10px] block">{ct.interval}</span>
                                            <div className="text-[18px] leading-[1.7]">
                                                <p>{ct.graduated}</p>
                                                <p>{ct.graduationProject}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </section>
                        ))}
                        {/* du an tieu bieu */}
                        {project.map((project, id) => (
                            <section ref={refs[project.id]} key={id} className="grid gap-6 bg-white/90 rounded-[12px] p-[30px] shadow-sm border-[1px] border-solid border-gray-100 transition-all duration-300 backdrop-blur-[4px] hover:bg-white hover:shadow-md">
                                <div className="flex justify-between items-center">
                                    <h2 className="font-bold text-[26px] relative after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[4px] after:rounded-[2px] after:bg-gradient-to-r after:from-black after:to-green-500 ">
                                        {project.title}
                                    </h2>
                                    {project.icon}
                                </div>
                                <ProjectSlider />
                            </section>
                        ))}
                        {/* diem manh */}
                        {strengths.map((st, id) => (
                            <section ref={refs[st.id]} key={id} className="grid gap-6 bg-white/90 rounded-[12px] p-[30px] shadow-sm border-[1px] border-solid border-gray-100 transition-all duration-300 backdrop-blur-[4px] hover:bg-white hover:shadow-md">
                                <div className="flex justify-between items-center">
                                    <h2 className="font-bold text-[26px] relative after:absolute after:bottom-[-10px] after:left-0 after:w-[60px] after:h-[4px] after:rounded-[2px] after:bg-gradient-to-r after:from-black after:to-green-500 ">
                                        {st.title}
                                    </h2>
                                    {st.icon}
                                </div>
                                <div className='grid grid-cols-1 md:grid-cols-2 gap-6 '>
                                    {st.content.map((item, index) => (
                                        <Card
                                            key={index}
                                            variant="outlined"
                                            sx={sxCard}
                                        >
                                            <Box mt={0.5} sx={sxBoxCard}>
                                                {item.icon}
                                            </Box>
                                            <CardContent sx={sxCardContent}>
                                                <Typography sx={sxTypography1} gutterBottom>
                                                    {item.title}
                                                </Typography>
                                                <Typography variant="body2" sx={sxTypography2}>
                                                    {item.desc}
                                                </Typography>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            </section>
                        ))}
                    </main>
                </div>
            </div>
        </div>
    )
}

export default Portfolio;
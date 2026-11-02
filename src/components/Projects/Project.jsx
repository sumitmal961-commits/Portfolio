import React from 'react'
import './Project.css'

function Project() {

    const projects = [
        {
            name: 'AI Powered Financial App',
            tools: ['Express', 'MongoDB', 'OpenAI API', 'AWS SES', 'AWS S3', 'Node Mailer', 'Joi', 'Puppeteer', 'EC2', 'PM2', 'Nginx'],
            myRole: 'Backend Developer',
            Description: "Me and my team built an AI - powered financial mobile application.I have developed API using Express, Typescript, OpenAI, AWS, and MongoDB.Used OTP via AWS SES, Google, and Facebook for the authentication system.Built AI assistants using OpenAI's latest model and trained using our dataset. Voice messages are converted to text using AWS Transcribe. The app fetches data from Google Sheets and generates a PDF term sheet, sent via AWS SES.",
        },

        {
            name: 'Travel Agency App',
            tools: ['NextJS', 'Tailwind CSS', 'Google Maps', 'NestJS', 'TypeScript', 'MySQL', 'AWS S3', 'Sun-Editor', 'Gmail Passkey'],
            myRole: 'Full Stack Developer',
            Description: "I have designed and developed a full-stack web app for 2Expedition, a travel agency in Armenia. I created the UI using NextJS, Typescript, MUI, TailwindCSS, Google Maps, Sun-Editor, and React Slick. The app supports multiple languages and currencies. I developed the API using NestJS, Typescript, MySQL, TypeORM, AWS, and Nodemailer. I deployed the front-end app to AWS Amplify and the back-end app to AWS EC2.",
        },

        {
            name: 'AI Powered Real Estate',
            tools: ['React', 'Bootstrap', 'SCSS', 'Stripe', 'Express', 'TypeScript', 'MongoDB', 'Azure Blob', 'OpenAI API', 'Replicate AI', 'Cronjob', 'JWT'],
            myRole: 'Full Stack Developer',
            Description: "My team built an AI-based real estate app using Replicate API and OpenAI. We used Express, Typescript, OpenAI, Replicate, Stripe, and Mongoose to develop the API. We utilized NextJS, Formik, TailwindCSS, and other npm libraries for the UI. We have trained multiple AI assistants using the latest GPT model and integrated Replicate API for image processing. We added role-based auth, subscription plans, Cron job scheduling, and payment integration with Stripe.",
        },

        {
            name: 'Newsroom Management',
            tools: ['NextJS', 'Material UI', 'Redux', 'Sun Editor', 'Calendar'],
            myRole: 'Full Stack Developer',
            Description: "My team and I developed a newspaper management dashboard application called Newsroom Management. As a front-end developer, I worked on creating the dashboard using NextJS, Material UI, Redux, Calendar, and other necessary npm libraries. We used React Redux to manage the application's state and React-hook-form and Sun Editor to handle forms.",
        }
    ]
    return (
        <section className="projects-section py-5">
            <div className="text-center mb-5">
                <span className="project-title">
                    PROJECTS
                </span>
            </div>

            <div className="container">

                {projects.map((project, index) => (

                    <div
                        className="card project-card mb-4"
                        key={index}>
                        <div className="card-header project-header">
                            <div className="dots">
                                <span className="dot red"></span>
                                <span className="dot yellow"></span>
                                <span className="dot greens"></span>
                            </div>
                            <h5 className="mb-0">
                                {project.name}
                            </h5>
                        </div>
                        <div className="card-body project-code">
                            <div>
                                <span className="pink">const</span>{" "}
                                project = {"{"}
                            </div>
                            <div className="ms-4">
                                name:{" "}
                                <span className="yellow-text">
                                    "{project.name}"
                                </span>
                            </div>

                            <div className="ms-4">
                                tools: [
                                {project.tools.map((tool, i) => (
                                    <span key={i} className="orange">
                                        "{tool}"
                                        {i < project.tools.length - 1 && ", "}
                                    </span>
                                ))}
                                ]
                            </div>

                            <div className="ms-4">
                                description:{" "}
                                <span className="blue">
                                    "{project.Description}"
                                </span>
                            </div>
                            <div>
                                {"}"};
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Project
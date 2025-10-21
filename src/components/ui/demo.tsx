'use client'

import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";
import { RainbowButton } from "@/components/ui/rainbow-button";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

export function SplineSceneBasic() {
    return (
        <div className="w-full min-h-screen bg-black">
            {/* Hero Section */}
            <section className="w-full h-screen bg-black relative overflow-hidden">
                {/* Spotlight effect */}
                <Spotlight
                    className="-top-40 left-0 md:left-60 md:-top-20 z-10"
                    fill="white"
                />

                <div className="flex h-full relative z-10">
                    {/* Left content */}
                    <div className="flex-1 p-8 relative z-10 flex flex-col justify-center ml-8">
                        <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
                            Dev/Track
                        </h1>
                        <p className="mt-6 text-gray-300 max-w-lg text-lg">
                            Join our developer community and bring your ideas to life.
                            Create immersive experiences that capture attention and enhance your skills.
                        </p>
                    </div>

                    {/* Right content */}
                    <div className="flex-1 relative">
                        <SplineScene
                            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                            className="w-full h-full"
                        />
                    </div>
                </div>

                {/* Rainbow Button at Bottom */}
                <div className="absolute bottom-45 left-2/8 transform -translate-x-1/2 z-20">
                    <RainbowButton
                        className="text-white text-lg px-12 py-4"
                        style={{
                            background: 'linear-gradient(#000000, #000000), linear-gradient(#000000 50%, rgba(0,0,0,0.6) 80%, rgba(0,0,0,0)), linear-gradient(90deg, hsl(var(--color-1)), hsl(var(--color-5)), hsl(var(--color-3)), hsl(var(--color-4)), hsl(var(--color-2)))',
                            backgroundClip: 'padding-box, border-box, border-box',
                            backgroundOrigin: 'border-box',
                            border: 'calc(0.08*1rem) solid transparent'
                        }}
                    >
                        Join Dev/Track
                    </RainbowButton>
                </div>
            </section>

            {/* About Section */}
            <section id="events" className="min-h-screen py-20 px-8 bg-black">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">About Dev Track Club</h2>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                            We are a community of passionate developers dedicated to learning,
                            building, and growing together in the world of technology.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white/10 backdrop-blur-md rounded-lg p-8 border border-white/20">
                            <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4 text-center">Code Together</h3>
                            <p className="text-gray-300 text-center">
                                Collaborate on projects, share knowledge, and learn from each other in our supportive community.
                            </p>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md rounded-lg p-8 border border-white/20">
                            <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4 text-center">Innovate</h3>
                            <p className="text-gray-300 text-center">
                                Push boundaries with cutting-edge technologies and innovative solutions to real-world problems.
                            </p>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md rounded-lg p-8 border border-white/20">
                            <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-4 text-center">Connect</h3>
                            <p className="text-gray-300 text-center">
                                Build lasting relationships with like-minded developers and industry professionals.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Events Section */}
            <section id="events" className="min-h-screen py-20 px-8 bg-black">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Events</h2>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                            Join our exciting events and workshops designed to enhance your development skills.
                        </p>

                        {/* Event Type Selector */}
                        <div className="flex justify-center mb-12">
                            <div className="bg-white/10 backdrop-blur-md rounded-full p-1 border border-white/20">
                                <button className="px-6 py-2 rounded-full text-sm font-medium transition-colors text-gray-300 hover:text-white">
                                    Upcoming Events
                                </button>
                                <button className="px-6 py-2 rounded-full text-sm font-medium transition-colors bg-white text-black">
                                    Past Events
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Past Events Content */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
                            <div className="text-gray-400 font-bold text-sm mb-2">DECEMBER 15, 2023</div>
                            <h3 className="text-xl font-bold text-white mb-3">React Workshop</h3>
                            <p className="text-gray-300 mb-4">
                                Advanced React patterns and best practices with hands-on coding sessions.
                            </p>
                            <div className="flex items-center text-sm text-gray-400">
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                2:00 PM - 5:00 PM
                            </div>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
                            <div className="text-gray-400 font-bold text-sm mb-2">DECEMBER 8, 2023</div>
                            <h3 className="text-xl font-bold text-white mb-3">AI & Machine Learning</h3>
                            <p className="text-gray-300 mb-4">
                                Explored the latest trends in AI development and machine learning applications.
                            </p>
                            <div className="flex items-center text-sm text-gray-400">
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                6:00 PM - 8:00 PM
                            </div>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
                            <div className="text-gray-400 font-bold text-sm mb-2">NOVEMBER 25, 2023</div>
                            <h3 className="text-xl font-bold text-white mb-3">Hackathon</h3>
                            <p className="text-gray-300 mb-4">
                                24-hour coding competition where teams built amazing projects together.
                            </p>
                            <div className="flex items-center text-sm text-gray-400">
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                All Day Event
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* We Are Proud Section */}
            <section className="min-h-screen py-20 px-8 bg-gradient-to-b from-black to-gray-900">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">We Are Proud</h2>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                            Hear from our amazing community members about their experiences with Dev Track Club.
                        </p>
                    </div>

                    <AnimatedTestimonials
                        testimonials={[
                            {
                                quote: "Dev Track Club has been instrumental in my career growth. The community support and learning opportunities are unmatched.",
                                name: "Sarah Chen",
                                designation: "Full Stack Developer at TechFlow",
                                src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=3560&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                            },
                            {
                                quote: "The workshops and events have helped me stay updated with the latest technologies. Amazing community!",
                                name: "Michael Rodriguez",
                                designation: "Frontend Developer at InnovateSphere",
                                src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                            },
                            {
                                quote: "Being part of Dev Track Club has opened so many doors for me. The networking opportunities are incredible.",
                                name: "Emily Watson",
                                designation: "Backend Engineer at CloudScale",
                                src: "https://images.unsplash.com/photo-1623582854588-d60de57fa33f?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                            },
                            {
                                quote: "The mentorship and guidance I've received here have been life-changing. Highly recommend joining!",
                                name: "James Kim",
                                designation: "DevOps Engineer at DataPro",
                                src: "https://images.unsplash.com/photo-1636041293178-808a6762ab39?q=80&w=3464&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                            },
                            {
                                quote: "Dev Track Club has helped me transition from a junior to senior developer. The resources are top-notch.",
                                name: "Lisa Thompson",
                                designation: "Senior Developer at FutureNet",
                                src: "https://images.unsplash.com/photo-1624561172888-ac93c696e10c?q=80&w=2592&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                            }
                        ]}
                        autoplay={true}
                    />
                </div>
            </section>

            {/* Members Section */}
            <section id="members" className="min-h-screen py-20 px-8 bg-black">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Members</h2>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                            Meet the talented developers who make our community vibrant and innovative.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 text-center">
                            <div className="w-20 h-20 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                                <span className="text-2xl font-bold text-white">SC</span>
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">Sarah Chen</h3>
                            <p className="text-gray-200 mb-3">Full Stack Developer</p>
                            <p className="text-sm text-gray-300 mb-4">
                                &ldquo;The community has helped me grow tremendously in my career. The collaborative environment is amazing.&rdquo;
                            </p>
                            <div className="flex justify-center space-x-2">
                                <span className="px-3 py-1 bg-white/20 rounded-full text-xs text-white">React</span>
                                <span className="px-3 py-1 bg-white/20 rounded-full text-xs text-white">Node.js</span>
                            </div>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 text-center">
                            <div className="w-20 h-20 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                                <span className="text-2xl font-bold text-white">AR</span>
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">Alex Rodriguez</h3>
                            <p className="text-gray-200 mb-3">Frontend Specialist</p>
                            <p className="text-sm text-gray-300 mb-4">
                                &ldquo;Amazing networking opportunities and learning resources. Highly recommend joining!&rdquo;
                            </p>
                            <div className="flex justify-center space-x-2">
                                <span className="px-3 py-1 bg-white/20 rounded-full text-xs text-white">Vue.js</span>
                                <span className="px-3 py-1 bg-white/20 rounded-full text-xs text-white">TypeScript</span>
                            </div>
                        </div>

                        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 text-center">
                            <div className="w-20 h-20 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                                <span className="text-2xl font-bold text-white">DK</span>
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">David Kim</h3>
                            <p className="text-gray-200 mb-3">Backend Engineer</p>
                            <p className="text-sm text-gray-300 mb-4">
                                &ldquo;Great place to collaborate on innovative projects and learn from experienced developers.&rdquo;
                            </p>
                            <div className="flex justify-center space-x-2">
                                <span className="px-3 py-1 bg-white/20 rounded-full text-xs text-white">Python</span>
                                <span className="px-3 py-1 bg-white/20 rounded-full text-xs text-white">AWS</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="min-h-screen py-20 px-8 bg-gradient-to-b from-black to-gray-900">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Get In Touch</h2>
                        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                            Ready to join our community? We&apos;d love to hear from you!
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12">
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
                            <div className="space-y-4">
                                <div className="flex items-center">
                                    <svg className="w-6 h-6 text-white mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    <span className="text-gray-300">hello@devtrackclub.com</span>
                                </div>
                                <div className="flex items-center">
                                    <svg className="w-6 h-6 text-white mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <span className="text-gray-300">San Francisco, CA</span>
                                </div>
                                <div className="flex items-center">
                                    <svg className="w-6 h-6 text-white mr-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span className="text-gray-300">Meetings: Every Tuesday 7PM</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold text-white mb-6">Join Our Community</h3>
                            <div className="space-y-4">
                                <button className="w-full px-6 py-3 bg-white text-black rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                                    Join Discord Server
                                </button>
                                <button className="w-full px-6 py-3 border border-white text-white rounded-lg font-semibold hover:bg-white hover:text-black transition-colors">
                                    Follow on GitHub
                                </button>
                                <button className="w-full px-6 py-3 border border-white text-white rounded-lg font-semibold hover:bg-white hover:text-black transition-colors">
                                    Connect on LinkedIn
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

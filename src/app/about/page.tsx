import { Navbar } from "@/components/ui/navbar";

export default function About() {
    return (
        <div className="min-h-screen bg-black">
            <Navbar />
            <div className="pt-16 px-8 py-16">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-8">
                        About Dev Track Club
                    </h1>
                    <div className="text-white space-y-6 text-lg">
                        <p>
                            Welcome to Dev Track Club, where developers come together to learn,
                            collaborate, and build amazing projects. We&apos;re a community-driven
                            organization focused on fostering growth and innovation in the tech space.
                        </p>
                        <p>
                            Our mission is to provide a platform for developers of all skill levels
                            to connect, share knowledge, and work on exciting projects together.
                            Whether you&apos;re a beginner just starting your coding journey or an
                            experienced developer looking to mentor others, there&apos;s a place for you here.
                        </p>
                        <p>
                            Join us for regular meetups, hackathons, workshops, and networking events
                            that will help you grow both personally and professionally in the tech industry.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

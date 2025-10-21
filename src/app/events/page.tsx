import { Navbar } from "@/components/ui/navbar";

export default function Events() {
    return (
        <div className="min-h-screen bg-black">
            <Navbar />
            <div className="pt-16 px-8 py-16">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-8">
                        Upcoming Events
                    </h1>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
                            <h3 className="text-xl font-semibold text-white mb-2">Weekly Coding Meetup</h3>
                            <p className="text-violet-200 mb-4">Every Saturday at 2:00 PM</p>
                            <p className="text-white">Join us for collaborative coding sessions and project discussions.</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
                            <h3 className="text-xl font-semibold text-white mb-2">Tech Talk Series</h3>
                            <p className="text-violet-200 mb-4">First Friday of every month</p>
                            <p className="text-white">Listen to industry experts share their insights and experiences.</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
                            <h3 className="text-xl font-semibold text-white mb-2">Hackathon 2024</h3>
                            <p className="text-violet-200 mb-4">March 15-17, 2024</p>
                            <p className="text-white">48-hour coding competition with amazing prizes and networking opportunities.</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
                            <h3 className="text-xl font-semibold text-white mb-2">Workshop: React Mastery</h3>
                            <p className="text-violet-200 mb-4">February 20, 2024</p>
                            <p className="text-white">Deep dive into advanced React concepts and best practices.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

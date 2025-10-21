import { Navbar } from "@/components/ui/navbar";

export default function Join() {
    return (
        <div className="min-h-screen bg-black">
            <Navbar />
            <div className="pt-16 px-8 py-16">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-8">
                        Join Dev Track Club
                    </h1>
                    <div className="text-white space-y-6 text-lg mb-8">
                        <p>
                            Ready to take your development skills to the next level? Join our community
                            of passionate developers and start your journey with us today.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
                            <h3 className="text-2xl font-semibold text-white mb-4">Free Membership</h3>
                            <ul className="text-white space-y-2">
                                <li>• Access to all community events</li>
                                <li>• Join our Discord server</li>
                                <li>• Participate in coding challenges</li>
                                <li>• Access to learning resources</li>
                                <li>• Network with other developers</li>
                            </ul>
                            <button className="w-full mt-6 bg-white text-violet-800 px-4 py-2 rounded-lg font-semibold hover:bg-violet-100 transition-colors">
                                Join for Free
                            </button>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
                            <h3 className="text-2xl font-semibold text-white mb-4">Premium Membership</h3>
                            <ul className="text-white space-y-2">
                                <li>• Everything in Free membership</li>
                                <li>• Priority access to workshops</li>
                                <li>• 1-on-1 mentoring sessions</li>
                                <li>• Exclusive project collaborations</li>
                                <li>• Early access to new features</li>
                            </ul>
                            <button className="w-full mt-6 bg-white text-violet-800 px-4 py-2 rounded-lg font-semibold hover:bg-violet-100 transition-colors">
                                Upgrade to Premium
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

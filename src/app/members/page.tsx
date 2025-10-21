import { Navbar } from "@/components/ui/navbar";

export default function Members() {
    return (
        <div className="min-h-screen bg-black">
            <Navbar />
            <div className="pt-16 px-8 py-16">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-8">
                        Our Members
                    </h1>
                    <div className="text-white space-y-6 text-lg">
                        <p>
                            Our community is made up of passionate developers from diverse backgrounds
                            and experience levels. From students to senior engineers, we all share
                            a common love for technology and continuous learning.
                        </p>
                        <div className="grid md:grid-cols-3 gap-6 mt-8">
                            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 text-center">
                                <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-4"></div>
                                <h3 className="text-xl font-semibold text-white mb-2">Sarah Chen</h3>
                                <p className="text-violet-200 mb-2">Full Stack Developer</p>
                                <p className="text-sm text-white">&ldquo;The community has helped me grow tremendously in my career.&rdquo;</p>
                            </div>
                            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 text-center">
                                <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-4"></div>
                                <h3 className="text-xl font-semibold text-white mb-2">Alex Rodriguez</h3>
                                <p className="text-violet-200 mb-2">Frontend Specialist</p>
                                <p className="text-sm text-white">&ldquo;Amazing networking opportunities and learning resources.&rdquo;</p>
                            </div>
                            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 text-center">
                                <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-4"></div>
                                <h3 className="text-xl font-semibold text-white mb-2">David Kim</h3>
                                <p className="text-violet-200 mb-2">Backend Engineer</p>
                                <p className="text-sm text-white">&ldquo;Great place to collaborate on innovative projects.&rdquo;</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

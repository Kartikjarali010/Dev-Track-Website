import { Navbar } from "@/components/ui/navbar";

export default function Contact() {
    return (
        <div className="min-h-screen bg-black">
            <Navbar />
            <div className="pt-16 px-8 py-16">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-8">
                        Contact Us
                    </h1>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="text-white space-y-6">
                            <div>
                                <h3 className="text-xl font-semibold mb-2">Get in Touch</h3>
                                <p className="text-violet-200">
                                    Have questions about our club or want to join? We&apos;d love to hear from you!
                                </p>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2">Email</h3>
                                <p className="text-violet-200">contact@devtrackclub.com</p>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2">Discord</h3>
                                <p className="text-violet-200">Join our Discord server for real-time discussions</p>
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2">GitHub</h3>
                                <p className="text-violet-200">Follow our open source projects</p>
                            </div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
                            <h3 className="text-xl font-semibold text-white mb-4">Send us a message</h3>
                            <form className="space-y-4">
                                <div>
                                    <input
                                        type="text"
                                        placeholder="Your Name"
                                        className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50"
                                    />
                                </div>
                                <div>
                                    <input
                                        type="email"
                                        placeholder="Your Email"
                                        className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50"
                                    />
                                </div>
                                <div>
                                    <textarea
                                        placeholder="Your Message"
                                        rows={4}
                                        className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/50"
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-white text-violet-800 px-4 py-2 rounded-lg font-semibold hover:bg-violet-100 transition-colors"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

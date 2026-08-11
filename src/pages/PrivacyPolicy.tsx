import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Shield, Lock, FileText, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Stars from "@/components/Stars";

const PrivacyPolicy = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const lastUpdated = "August 11, 2026";

    return (
        <div className="relative min-h-screen bg-space-dark text-white overflow-hidden font-sans">
            <Stars />
            <div className="relative z-10">
                <Navbar />

                <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto">
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-space-lavender transition-colors mb-8"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to Home
                        </Link>

                        <div className="text-center mb-12">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-space-purple/10 border border-space-purple/30 mb-6">
                                <Shield className="w-8 h-8 text-space-purple" />
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold font-orbitron mb-4 text-white">
                                Privacy{" "}
                                <span className="text-space-purple">
                                    Policy
                                </span>
                            </h1>
                            <p className="text-gray-400 max-w-2xl mx-auto">
                                Your privacy matters to us. This policy explains
                                how TechTon collects, uses, and protects your
                                personal information.
                            </p>
                        </div>

                        <div className="bg-white/5 border border-white/10 rounded-xl p-6 md:p-10 backdrop-blur-sm">
                            <div className="flex items-center justify-between text-sm text-gray-500 border-b border-white/10 pb-6 mb-8">
                                <span className="flex items-center gap-2">
                                    <FileText className="w-4 h-4" />
                                    Legal Document
                                </span>
                                <span>Last updated: {lastUpdated}</span>
                            </div>

                            <div className="space-y-10">
                                <div className="policy-section">
                                    <h2 className="text-xl font-orbitron font-semibold text-white mb-3">
                                        1. Information We Collect
                                    </h2>
                                    <p className="text-gray-400 leading-relaxed">
                                        We collect information you provide
                                        directly to us, such as your name, email
                                        address, and any messages or inquiries
                                        submitted through our contact forms. We
                                        may also collect technical information
                                        including your IP address, browser type,
                                        and device information when you interact
                                        with our website.
                                    </p>
                                </div>

                                <div className="policy-section">
                                    <h2 className="text-xl font-orbitron font-semibold text-white mb-3">
                                        2. How We Use Your Information
                                    </h2>
                                    <p className="text-gray-400 leading-relaxed mb-3">
                                        TechTon uses the information we collect
                                        to:
                                    </p>
                                    <ul className="list-disc list-inside text-gray-400 leading-relaxed space-y-1">
                                        <li>
                                            Respond to your questions and
                                            support requests
                                        </li>
                                        <li>
                                            Send updates about community events,
                                            hackathons, and opportunities
                                        </li>
                                        <li>
                                            Improve our website, services, and
                                            user experience
                                        </li>
                                        <li>
                                            Ensure the security and integrity of
                                            our platform
                                        </li>
                                    </ul>
                                </div>

                                <div className="policy-section">
                                    <h2 className="text-xl font-orbitron font-semibold text-white mb-3">
                                        3. Sharing Your Information
                                    </h2>
                                    <p className="text-gray-400 leading-relaxed">
                                        We do not sell or rent your personal
                                        information to third parties. We may
                                        share information with trusted service
                                        providers who help us operate our
                                        website and community, provided they
                                        agree to keep your information
                                        confidential and secure.
                                    </p>
                                </div>

                                <div className="policy-section">
                                    <h2 className="text-xl font-orbitron font-semibold text-white mb-3">
                                        4. Data Security
                                    </h2>
                                    <p className="text-gray-400 leading-relaxed">
                                        We implement reasonable security
                                        measures to protect your personal data
                                        from unauthorized access, alteration,
                                        disclosure, or destruction. However, no
                                        internet transmission or electronic
                                        storage method is completely secure, and
                                        we cannot guarantee absolute security.
                                    </p>
                                </div>

                                <div className="policy-section">
                                    <h2 className="text-xl font-orbitron font-semibold text-white mb-3">
                                        5. Cookies & Tracking
                                    </h2>
                                    <p className="text-gray-400 leading-relaxed">
                                        Our website may use cookies and similar
                                        technologies to enhance your browsing
                                        experience, analyze traffic, and
                                        understand how visitors use our site.
                                        You can adjust your browser settings to
                                        refuse cookies, though some features may
                                        not function properly.
                                    </p>
                                </div>

                                <div className="policy-section">
                                    <h2 className="text-xl font-orbitron font-semibold text-white mb-3">
                                        6. Your Rights
                                    </h2>
                                    <p className="text-gray-400 leading-relaxed">
                                        You have the right to access, update, or
                                        delete your personal information. If you
                                        would like to exercise any of these
                                        rights, please contact us using the
                                        information below. We will respond to
                                        your request as soon as reasonably
                                        possible.
                                    </p>
                                </div>

                                <div className="policy-section">
                                    <h2 className="text-xl font-orbitron font-semibold text-white mb-3">
                                        7. Changes to This Policy
                                    </h2>
                                    <p className="text-gray-400 leading-relaxed">
                                        We may update this Privacy Policy from
                                        time to time to reflect changes in our
                                        practices or legal requirements. We
                                        encourage you to review this page
                                        periodically. Continued use of the
                                        website after changes constitutes
                                        acceptance of the updated policy.
                                    </p>
                                </div>

                                <div className="policy-section">
                                    <h2 className="text-xl font-orbitron font-semibold text-white mb-3">
                                        8. Contact Us
                                    </h2>
                                    <p className="text-gray-400 leading-relaxed mb-4">
                                        If you have any questions, concerns, or
                                        requests regarding this Privacy Policy
                                        or our data practices, please reach out
                                        to us.
                                    </p>
                                    <a
                                        href="mailto:contact@techton.live"
                                        className="inline-flex items-center gap-2 text-space-lavender hover:text-white transition-colors"
                                    >
                                        <Mail className="w-4 h-4" />
                                        contact@techton.live
                                    </a>
                                </div>
                            </div>

                            <div className="mt-10 pt-6 border-t border-white/10 flex items-center gap-3 text-sm text-gray-500">
                                <Lock className="w-4 h-4 text-space-purple" />
                                <span>
                                    Your data is handled with care and respect.
                                </span>
                            </div>
                        </div>
                    </div>
                </main>

                <Footer />
            </div>
        </div>
    );
};

export default PrivacyPolicy;

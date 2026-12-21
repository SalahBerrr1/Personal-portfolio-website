// ContactForm.jsx
import { Send } from "lucide-react";

export default function ContactForm ({formData, handleChange, handleSubmit, isSending}){
    return(
        <form onSubmit={handleSubmit} className="w-full space-y-6">
            {/* Name & Email Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-gray-200 font-medium mb-2">Full Name</label>
                    <input  type="text"  name="name"  value={formData.name}  onChange={handleChange}  placeholder="Your Name"  className="w-full px-4 py-3 border bg-gray-700 border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"  required disabled={isSending}/>
                </div>
                <div>
                    <label className="block text-gray-200 font-medium mb-2">Email</label>
                    <input  type="email"  name="email"  value={formData.email}  onChange={handleChange}  placeholder="youremail@mail.com"  className="w-full px-4 py-3 bg-gray-700 border border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"  required disabled={isSending}/>
                </div>
            </div>

            {/* Subject */}
            <div>
                <label className="block text-gray-200 font-medium mb-2">Subject</label>
                <input  type="text"  name="subject"  value={formData.subject}  onChange={handleChange}  placeholder="Project Discussion"  className="w-full px-4 py-3 border bg-gray-700 border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"  required disabled={isSending}/>
            </div>

            {/* Message */}
            <div>
                <label className="block text-gray-200 font-medium mb-2">Message</label>
                <textarea  name="message"  value={formData.message}  onChange={handleChange}  placeholder="Tell me about your project..."  rows="6"  className="w-full px-4 py-3 bg-gray-700 border border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none"  required disabled={isSending}></textarea>
            </div>

            {/* Submit Button */}
            <button  type="submit"  disabled={isSending} className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">

                {isSending ? (
                    <>
                        <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
                        Sending...
                    </>
                ) : (
                    <>
                        <Send size={20} /> Send Message
                    </>
                )}
            </button>
        </form>
    )
}
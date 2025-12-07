import { useState } from 'react'
import SectionHeader from './SectionHeader'
import Button from './Button'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="relative bg-white min-h-[1178px] py-[142px] px-0">
      <div className="max-w-[1920px] mx-auto">
        {/* Section Header */}
        <div className="flex justify-center mb-[24px]">
          <SectionHeader title="CONTACT" />
        </div>

        {/* Description */}
        <p className="text-center font-open-sans text-[15px] text-black leading-[1.387] max-w-[763px] mx-auto mb-[108px]">
          Nulla in velit a metus rhoncus tempus. Nulla congue nulla vel sem varius finibus. Sed ornare sit amet lorem sed viverra. In vel urna quis libero viverra facilisis ut ac est.
        </p>

        {/* Separator */}
        <div className="flex justify-center mb-[108px]">
          <div className="w-[170px] h-[12px] bg-black"></div>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="max-w-[609px] mx-auto">
          {/* Name */}
          <div className="relative mb-[48px]">
            <div className="absolute left-0 top-0 w-[5px] h-[48px] bg-black"></div>
            <div className="absolute left-0 top-[48px] w-[609px] h-[5px] bg-black"></div>
            <label className="absolute left-[19px] top-[16px] font-montserrat font-bold text-[14px] text-gray-input tracking-[0.56px]">
              ENTER YOUR NAME*
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full h-[48px] pl-[19px] pr-4 pt-8 pb-2 border-0 border-b-[5px] border-black bg-transparent focus:outline-none focus:ring-0"
            />
          </div>

          {/* Email */}
          <div className="relative mb-[48px]">
            <div className="absolute left-0 top-0 w-[5px] h-[48px] bg-black"></div>
            <div className="absolute left-0 top-[48px] w-[609px] h-[5px] bg-black"></div>
            <label className="absolute left-[20px] top-[16px] font-montserrat font-bold text-[14px] text-gray-input tracking-[0.56px]">
              ENTER YOUR EMAIL*
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full h-[48px] pl-[20px] pr-4 pt-8 pb-2 border-0 border-b-[5px] border-black bg-transparent focus:outline-none focus:ring-0"
            />
          </div>

          {/* Phone */}
          <div className="relative mb-[48px]">
            <div className="absolute left-0 top-0 w-[5px] h-[48px] bg-black"></div>
            <div className="absolute left-0 top-[48px] w-[609px] h-[5px] bg-black"></div>
            <label className="absolute left-[20px] top-[16px] font-montserrat font-bold text-[14px] text-gray-input tracking-[0.56px]">
              PHONE NUMBER
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full h-[48px] pl-[20px] pr-4 pt-8 pb-2 border-0 border-b-[5px] border-black bg-transparent focus:outline-none focus:ring-0"
            />
          </div>

          {/* Message */}
          <div className="relative mb-[48px]">
            <div className="absolute left-0 top-0 w-[5px] h-[184px] bg-black"></div>
            <div className="absolute left-0 bottom-0 w-[609px] h-[5px] bg-black"></div>
            <label className="absolute left-[20px] top-[16px] font-montserrat font-bold text-[14px] text-gray-input tracking-[0.56px]">
              YOUR MESSAGE*
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={6}
              className="w-full h-[184px] pl-[20px] pr-4 pt-8 pb-2 border-0 border-b-[5px] border-black bg-transparent focus:outline-none focus:ring-0 resize-none"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-center mt-[48px]">
            <button
              type="submit"
              className="relative h-[45px] px-[98.5px] flex items-center justify-center font-montserrat font-bold text-[16px] text-black tracking-[1.6px] border-2 border-black hover:bg-black hover:text-white transition-all duration-300"
            >
              <div className="absolute left-0 top-0 h-full w-0 flex items-center justify-center">
                <div className="h-full w-[45px] border-l-2 border-current"></div>
              </div>
              <span>SUBMIT</span>
              <div className="absolute right-0 top-0 h-full w-0 flex items-center justify-center">
                <div className="h-full w-[45px] border-r-2 border-current"></div>
              </div>
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Contact


'use client'

export default function MapComponent() {
  return (
    <div className="w-full h-full">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1881.2562186743792!2d72.85252029839474!3d19.433461099999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7a98c2c3e06a1%3A0xb286ae4258b18017!2sDream%20Fitness%20Point!5e0!3m2!1sen!2sin!4v1767526464948!5m2!1sen!2sin"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-full"
      />
          </div>
  )
}

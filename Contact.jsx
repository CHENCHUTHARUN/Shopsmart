function Contact(){

  return(
    <div className="max-w-5xl mx-auto py-20">

      <h1 className="text-3xl font-bold mb-10">
        Contact Us
      </h1>

      <p>Email: support@foreverfashion.com</p>

      <p>Phone: +91 9876543210</p>

      <p>Address: Bangalore, India</p>

      <form className="mt-6 space-y-4">

        <input
          type="text"
          placeholder="Your Name"
          className="border p-3 w-full"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="border p-3 w-full"
        />

        <textarea
          placeholder="Message"
          className="border p-3 w-full"
        />

        <button className="bg-black text-white px-6 py-3">
          Send Message
        </button>

      </form>

    </div>
  )
}

export default Contact
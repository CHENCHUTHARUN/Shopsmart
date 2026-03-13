function Signup(){

  return(
    <div className="max-w-md mx-auto py-20">

      <h1 className="text-3xl font-bold mb-6">
        Create Account
      </h1>

      <input
        type="text"
        placeholder="Name"
        className="border p-3 w-full mb-4"
      />

      <input
        type="email"
        placeholder="Email"
        className="border p-3 w-full mb-4"
      />

      <input
        type="password"
        placeholder="Password"
        className="border p-3 w-full mb-4"
      />

      <button className="bg-black text-white w-full py-3">
        Sign Up
      </button>

    </div>
  )
}

export default Signup